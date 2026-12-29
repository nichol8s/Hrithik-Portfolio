"""Build the original cinema camera, export named glTF assemblies and render previews.

Run with Blender 5.3 in background mode:
blender.exe --background --factory-startup --python scripts/blender/build_cinema_camera.py
Pass -- --skip-previews to export without rendering.
Model coordinates in helpers are (right, up, optical-forward). glTF uses +Z optical-forward.
"""
import bpy
import math
import json
import sys
from pathlib import Path
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[2]
BLEND = ROOT / "assets/blender/cinema-camera.blend"
EXPORT = ROOT / "public/models/cinema-camera.glb"
PREVIEW = ROOT / "assets/blender/previews"
for folder in (BLEND.parent, EXPORT.parent, PREVIEW):
    folder.mkdir(parents=True, exist_ok=True)

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes, bpy.data.materials, bpy.data.curves):
    for block in list(datablocks):
        if block.users == 0:
            datablocks.remove(block)

def point(v):
    return (v[0], -v[2], v[1])

def material(name, color, metal=0, rough=.4, transmission=0):
    result = bpy.data.materials.new(name)
    result.diffuse_color = (*color, 1)
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metal
    shader.inputs["Roughness"].default_value = rough
    shader.inputs["Transmission Weight"].default_value = transmission
    shader.inputs["IOR"].default_value = 1.52
    return result

graphite = material("Anodized graphite", (.052, .059, .067), .75, .31)
black = material("Ceramic black", (.012, .016, .021), .35, .38)
silver = material("Titanium machined edges", (.33, .37, .40), .92, .23)
rubber = material("Fine rubber grip", (.018, .021, .024), .05, .78)
orange = material("Burnt orange index", (.8, .13, .035), .5, .32)
white = material("Etched ivory", (.7, .72, .69), .25, .38)
glass = material("Optical coating", (.16, .24, .29), .08, .06, .94)
pcb = material("Sensor carrier ceramic", (.026, .065, .063), .45, .38)
sensor_mat = material("Sensor interference surface", (.2, .12, .27), .78, .18)
gold = material("Contacts", (.5, .29, .09), .86, .26)
screen = material("OLED dark", (.012, .032, .038), .2, .2)
screen.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (.02, .07, .08, 1)
screen.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = .3

groups = {}
def assembly(name):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    groups[name] = obj
    return obj

for name in ("body", "panelLeft", "panelRight", "lensMount", "barrel", "focus",
             "apertureRing", "frontGlass", "optics", "opticA", "opticB", "iris",
             "sensor", "rear", "handle", "grip"):
    assembly(name)

def finish(obj, name, mat, parent, bevel=0, segments=3):
    obj.name = name
    if mat:
        obj.data.materials.append(mat)
    obj.parent = groups[parent]
    if bevel:
        modifier = obj.modifiers.new("Machined edge radius", "BEVEL")
        modifier.width = bevel
        modifier.segments = segments
        modifier = obj.modifiers.new("Face-weighted normals", "WEIGHTED_NORMAL")
        modifier.keep_sharp = True
        modifier.weight = 40
    return obj

def box(name, pos, size, mat, parent, bevel=.025, segments=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=point(pos))
    obj = bpy.context.object
    obj.dimensions = (size[0], size[2], size[1])
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(obj, name, mat, parent, bevel, segments)

def cylinder(name, pos, radius, length, mat, parent, vertices=48, bevel=.008):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=length,
                                      location=point(pos), rotation=(math.pi/2, 0, 0))
    obj = bpy.context.object
    for face in obj.data.polygons:
        face.use_smooth = len(face.vertices) == 4
    return finish(obj, name, mat, parent, bevel)

def lathe(name, profile, mat, parent, segments=80):
    vertices, faces = [], []
    for radius, z in profile:
        for i in range(segments):
            angle = i * 2 * math.pi / segments
            vertices.append(point((radius*math.cos(angle), radius*math.sin(angle), z)))
    rows = len(profile)
    for row in range(rows):
        next_row = (row + 1) % rows
        for i in range(segments):
            nxt = (i+1) % segments
            faces.append((row*segments+i, row*segments+nxt,
                          next_row*segments+nxt, next_row*segments+i))
    mesh = bpy.data.meshes.new(name)
    if mat == glass:
        faces = [tuple(reversed(face)) for face in faces]
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    finish(obj, name, mat, parent)
    for face in mesh.polygons:
        face.use_smooth = True
    return obj

def ring(name, z, inner, outer, depth, mat, parent):
    return lathe(name, [(inner, z-depth/2), (outer-.008, z-depth/2),
                       (outer, z-depth/2+.008), (outer, z+depth/2-.008),
                       (outer-.008, z+depth/2), (inner, z+depth/2)], mat, parent)

def screw(pos, parent, direction="front"):
    x, y, z = pos
    if direction == "front":
        cylinder("Recessed hex fastener", pos, .037, .018, silver, parent, 6, .002)
        box("Fastener socket", (x, y, z+.011), (.026, .009, .003), black, parent, .001)
    else:
        obj = cylinder("Captive panel screw", pos, .033, .015, silver, parent, 12, .002)
        obj.rotation_euler = (0, math.pi/2, 0)
        socket = box("Panel fastener socket", (x + (.01 if x>0 else -.01), y, z),
                     (.003, .012, .031), black, parent, .001)

def extrude_profile(name, outline, z0, z1, mat, parent, bevel=.03):
    verts = [point((x, y, z)) for z in (z0, z1) for x, y in outline]
    n = len(outline)
    faces = [tuple(range(n-1, -1, -1)), tuple(range(n, n*2))]
    faces += [(i, (i+1)%n, (i+1)%n+n, i+n) for i in range(n)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    return finish(obj, name, mat, parent, bevel)

def glass_element(name, z, radius, sag, parent):
    # Closed manifold biconvex element with welded pole vertices (no center pinhole).
    segments = 64
    rings = 14
    profile = []
    for i in range(1, rings + 1):
        r = radius * (i / rings)
        profile.append((r, z + sag * (1 - (r/radius)**2) + .013))
    for i in range(rings, 0, -1):
        r = radius * (i / rings)
        profile.append((r, z - sag * (1 - (r/radius)**2) - .013))

    vertices = []
    for r, pz in profile:
        for i in range(segments):
            angle = i * 2 * math.pi / segments
            vertices.append(point((r*math.cos(angle), r*math.sin(angle), pz)))
    front_pole = len(vertices)
    vertices.append(point((0, 0, z + sag + .013)))
    back_pole = len(vertices)
    vertices.append(point((0, 0, z - sag - .013)))

    rows = len(profile)
    faces = []
    # Side quads reversed from raw lathe so normals point outward.
    for row in range(rows - 1):
        for i in range(segments):
            nxt = (i + 1) % segments
            a = row * segments + i
            b = row * segments + nxt
            c = (row + 1) * segments + nxt
            d = (row + 1) * segments + i
            faces.append((a, d, c, b))
    # Front and back pole triangle fans with outward normals.
    last_row = (rows - 1) * segments
    for i in range(segments):
        nxt = (i + 1) % segments
        faces.append((front_pole, i, nxt))
        faces.append((back_pole, last_row + nxt, last_row + i))

    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    finish(obj, name, glass, parent)
    for face in mesh.polygons:
        face.use_smooth = True
    ring(name+" retaining cell", z, radius*.97, radius*1.04, .075, black, parent)
    ring(name+" polished seat", z+.042, radius*.97, radius*1.02, .009, silver, parent)

def side_text(body, x, up, depth, text, size=.04, mat=white):
    bpy.ops.object.text_add(location=point((x, up, depth)))
    obj = bpy.context.object
    obj.data.body = text
    obj.data.size = size
    obj.data.extrude = .0003
    # Face +X, baseline runs along the body depth.
    obj.rotation_euler = (math.pi/2, 0, math.pi/2)
    obj.data.align_x = "CENTER"
    obj.data.materials.append(mat)
    obj.parent = groups[body]
    return obj

# Faceted structural cage, machined front and back bulkheads.
outline = [(-.76,-.71),(.76,-.71),(.89,-.56),(.89,.49),
           (.66,.78),(-.66,.78),(-.89,.49),(-.89,-.56)]
extrude_profile("Shouldered front bulkhead", outline, .48, .63, graphite, "body")
extrude_profile("Rear structural bulkhead", outline, -.94, -.81, graphite, "body")
for x in (-.73,.73):
    for y in (-.58,.56):
        box("Internal chassis beam", (x,y,-.16), (.13,.15,1.4), graphite, "body", .018)
        screw((x,y,.647), "body")
box("Upper machined bridge", (0,.73,-.15), (1.3,.1,1.35), graphite, "body")
box("Lower chassis", (0,-.73,-.15), (1.55,.12,1.55), graphite, "body")
# Cooling block is visible after the shells move away.
for x in range(13):
    box("Heat sink fin", (-.58+x*.095,.21,-.52), (.029,.68,.48), black, "body", .006)
box("Processor carrier", (0,.0,-.28), (1.25,.99,.05), pcb, "body", .012)
for x,y in ((-.3,-.2),(.3,.15),(-.35,.3)):
    box("Processor package", (x,y,-.23), (.27,.2,.045), graphite, "body", .009)

# Removable panels with real ventilation slots.
for side, name in ((-1,"panelLeft"),(1,"panelRight")):
    panel = box("Service panel", (side*.91,.0,-.15), (.09,1.25,1.27), graphite, name, .035)
    # Apply the edge treatment before boolean ventilation cuts.
    bpy.context.view_layer.objects.active = panel
    for mod in list(panel.modifiers):
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for i in range(7):
        cutter = box("Vent cutting tool", (side*.91,.4-i*.09,-.5), (.25,.036,.42),
                     None, name, .015)
        bpy.context.view_layer.objects.active = cutter
        for mod in list(cutter.modifiers):
            bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.context.view_layer.objects.active = panel
        mod = panel.modifiers.new("Ventilation opening", "BOOLEAN")
        mod.operation = "DIFFERENCE"
        mod.object = cutter
        bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(cutter, do_unlink=True)
    for y in (-.52,.52):
        for z in (-.69,.39):
            screw((side*.967,y,z), name, "side")
    box("Panel recessed seam", (side*.968,-.4,-.15), (.009,.015,.91), black, name, .003)

# Control side: recessed display, rotary controls, connectors and etched labels.
box("Display seat", (.978,.09,.12), (.045,.43,.47), black, "panelRight", .025)
box("Display glass", (1.004,.09,.12), (.015,.34,.38), screen, "panelRight", .012)
side_text("panelRight", 1.016,.1,.12,"REC  24",.042)
side_text("panelRight", 1.016,.02,.12,"180°  800",.027)
for i,z in enumerate((-.47,-.22,.04,.3)):
    obj = cylinder("Control dial", (1.005,-.36,z), .077, .04, black, "panelRight", 32)
    obj.rotation_euler = (0,math.pi/2,0)
    obj = cylinder("Dial brushed face", (1.031,-.36,z), .055, .008, silver, "panelRight",32)
    obj.rotation_euler = (0,math.pi/2,0)
    side_text("panelRight",1.044,-.375,z,str(i+1),.035,black)
for z in (-.64,-.38):
    for y in (-.1,.12):
        obj = cylinder("Locking connector",(-.992,y,z),.09,.06,silver,"panelLeft",32)
        obj.rotation_euler=(0,math.pi/2,0)
        obj = cylinder("Connector insulator",(-1.03,y,z),.065,.02,black,"panelLeft",24)
        obj.rotation_euler=(0,math.pi/2,0)

# Lens mount, coupling pins, flange and calibrated rings.
ring("Mount collar", .7,.46,.66,.18,silver,"lensMount")
ring("Mount black gasket", .8,.46,.63,.025,black,"lensMount")
for i in range(6):
    a=2*math.pi*i/6
    screw((.57*math.cos(a),.57*math.sin(a),.806),"lensMount")
for i in range(9):
    a=.5+i*.11
    cylinder("Electronic lens contact",(.48*math.cos(a),.48*math.sin(a),.81),.015,.008,gold,"lensMount",12,.001)

lathe("Cinema lens stepped housing",[
    (.47,.81),(.56,.81),(.57,.9),(.57,1.05),(.61,1.12),(.61,1.63),
    (.65,1.67),(.65,2.17),(.73,2.24),(.73,2.6),(.77,2.64),(.77,2.77),
    (.68,2.77),(.68,2.55),(.58,2.12),(.51,1.5),(.45,.88)
],black,"barrel")
for z,r in ((.91,.575),(1.08,.59),(1.65,.65),(2.2,.72),(2.62,.765),(2.75,.77)):
    ring("Precision silver land",z,r-.025,r,.013,silver,"barrel")
ring("Single orange datum",2.24,.701,.73,.023,orange,"barrel")
# Inner baffles protect the optical train and prevent a hollow-pipe appearance.
for i in range(9):
    z=.95+i*.19
    r=.46+i*.025
    ring("Internal anti-reflection baffle",z,r-.025,r+.035,.024,black,"barrel")

for name,z,r,width,count in (("focus",1.93,.684,.29,96),("apertureRing",1.24,.635,.16,80)):
    ring("Ring carrier",z,r-.07,r,width,graphite,name)
    for i in range(count):
        angle=i*2*math.pi/count
        obj=box("Diamond knurl tooth",(r*math.cos(angle),r*math.sin(angle),z),
                (.018,.032,width*.92),rubber,name,.003,1)
        # Rotate the rib around the optical axis.
        obj.rotation_euler[1]=-angle
    for dz in (-width/2,width/2):
        ring("Ring chamfer",z+dz,r-.025,r+.006,.016,silver,name)
    # Calibration hash marks are geometry, not an external texture.
    for i in range(40):
        a=i*math.pi*2/40
        obj=box("Engraved calibration tick",((r+.009)*math.cos(a),(r+.009)*math.sin(a),z+width/2+.06),
                (.008,.012,.038 if i%5 else .072),white,name,.001,1)
        obj.rotation_euler[1]=-a
    for i,label in enumerate(["∞","15","8","5","3","2","1.5","1"] if name=="focus" else ["2","2.8","4","5.6","8","11","16"]):
        a=-.8+i*.27
        bpy.ops.object.text_add(location=point(((r+.012)*math.cos(a),(r+.012)*math.sin(a),z+width/2+.115)))
        obj=bpy.context.object
        obj.data.body=label
        obj.data.size=.046
        obj.data.align_x="CENTER"
        obj.rotation_euler=(math.pi/2,0,math.pi/2-a)
        obj.data.materials.append(white)
        obj.parent=groups[name]

# Biconvex coated glass in independent retaining cells.
glass_element("Front optical element",2.7,.665,.063,"frontGlass")
glass_element("First internal optical element",2.13,.56,.065,"optics")
glass_element("Second internal optical element",1.67,.51,.055,"opticA")
glass_element("Rear optical element",1.02,.435,.04,"opticB")
ring("Iris outer assembly",1.44,.39,.54,.09,graphite,"iris")
ring("Iris polished bearing",1.49,.38,.52,.014,silver,"iris")
# Seven overlapping curved leaves retain an open central aperture.
for blade in range(7):
    a=blade*2*math.pi/7
    outline=[]
    for r,offset in ((.16,.0),(.26,-.34),(.45,-.22),(.5,.35),(.31,.63),(.16,.7)):
        outline.append((r*math.cos(a+offset),r*math.sin(a+offset)))
    extrude_profile("Overlapping iris leaf",outline,1.437+blade*.001,1.443+blade*.001,
                    silver if blade%2 else graphite,"iris",.001)

# Sensor board with a ceramic package, substrate traces and spring contacts.
box("Sensor board",(0,0,.33),(1.26,1.01,.075),pcb,"sensor",.025)
box("Sensor shield",(0,0,.39),(1.05,.8,.05),silver,"sensor",.02)
box("Sensor ceramic frame",(0,0,.428),(.92,.66,.025),black,"sensor",.012)
box("Image sensor",(0,0,.448),(.77,.51,.012),sensor_mat,"sensor",.005)
for x in (-.56,.56):
    for y in (-.42,.42):
        screw((x,y,.38),"sensor")
for side in (-1,1):
    for i in range(16):
        box("Sensor contacts",(side*.527,-.31+i*.04,.426),(.055,.015,.009),gold,"sensor",.001)
for i in range(9):
    box("Readout bus",(-.4+i*.1,-.48,.375),(.008,.025,.006),gold,"sensor",.001)

# Rear battery module with a dovetail, latch and capacity indicator.
box("Battery coupling",(0,0,-1.02),(1.12,1.15,.16),silver,"rear",.03)
extrude_profile("Rear power housing",[(-.62,-.6),(.62,-.6),(.69,-.48),(.69,.42),(.49,.66),(-.49,.66),(-.69,.42),(-.69,-.48)],
                -1.48,-1.1,black,"rear",.055)
for x in range(8):
    box("Battery cooling groove",(-.5+x*.14,0,-1.49),(.025,.87,.015),graphite,"rear",.004)
box("Battery latch",(0,.7,-1.21),(.34,.065,.16),orange,"rear",.018)
for i in range(4):
    box("Power indicator",(.24+i*.07,-.43,-1.51),(.034,.02,.009),white,"rear",.003)

# Open, sculpted top handle. Six sockets across its recessed metal spine.
for z in (-.62,.39):
    extrude_profile("Handle support",[(-.15,.76),(.15,.76),(.19,1.25),(-.19,1.25)],z-.1,z+.1,graphite,"handle",.035)
box("Top handle metal spine",(0,1.31,-.07),(.42,.19,1.61),silver,"handle",.05)
box("Top handle rubber inset",(0,1.425,-.1),(.37,.08,1.17),rubber,"handle",.028)
for i in range(6):
    obj=cylinder("Handle mounting socket",(0,1.477,-.58+i*.2),.04,.016,black,"handle",16,.002)
    obj.rotation_euler=(0,0,0)
for i in range(10):
    box("Handle grip flute",(0,1.473,-.52+i*.1),(.3,.009,.012),graphite,"handle",.003)
# Low-profile quick release base and twin 15mm-style rods.
box("Quick release wedge",(0,-.855,-.1),(1.42,.12,1.65),silver,"body",.025)
box("Rod bridge",(0,-.99,.12),(1.55,.16,.49),graphite,"body",.02)
for x in (-.55,.55):
    cylinder("Mounting rail",(x,-1.08,.65),.067,3.1,silver,"body",40,.01)
box("Base release latch",(.8,-.86,-.15),(.1,.08,.38),orange,"body",.012)

# Articulated side grip is off the control panel and exposes the recorder body.
box("Grip rosette hub",(-1.02,-.12,.08),(.15,.42,.42),silver,"grip",.025)
extrude_profile("Contoured handgrip",[(-1.18,-.62),(-1.49,-.54),(-1.57,.14),(-1.45,.39),(-1.15,.31)],
                -.1,.48,rubber,"grip",.1)
for i in range(5):
    box("Grip finger contour",(-1.53,-.45+i*.13,.2),(.04,.035,.47),graphite,"grip",.013)
box("Record trigger",(-1.33,.43,.26),(.18,.045,.13),orange,"grip",.02)

# Apply modifiers and combine by material within each independently movable assembly.
# This keeps the GLB draw-call count controlled while the blend stays editable.
bpy.ops.object.select_all(action="DESELECT")
for obj in list(bpy.context.scene.objects):
    if obj.type in {"MESH","FONT"}:
        obj.select_set(True)
        bpy.context.view_layer.objects.active=obj
        bpy.ops.object.convert(target="MESH")
        for face in obj.data.polygons:
            # Weighted normals plus bevels preserve planar precision.
            if len(face.vertices)>4:
                face.use_smooth=False
        obj.select_set(False)

# Keep an editable master before joining export meshes.
model_objects=[obj for obj in bpy.context.scene.objects if obj.type=="MESH"]
scene=bpy.context.scene
scene.render.engine="CYCLES"
scene.cycles.samples=32
scene.cycles.use_denoising=True
scene.render.resolution_x=1100
scene.render.resolution_y=800
scene.render.resolution_percentage=100
scene.world.color=(.035,.035,.035)
scene.view_settings.view_transform="AgX"
scene.view_settings.look="AgX - Medium High Contrast"
scene.render.image_settings.file_format="PNG"

def light(name, location, energy, size, color, target=(0,-.4,0)):
    data=bpy.data.lights.new(name,"AREA")
    data.energy=energy
    data.shape="DISK"
    data.size=size
    data.color=color
    obj=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(obj)
    obj.location=location
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat("-Z","Y").to_euler()
    return obj

light("Large neutral softbox",(1,-4.5,6),950,5,(1,.96,.91))
light("Cool vertical reflection",(-4,-1,2),700,4,(.72,.82,1))
light("Warm contour strip",(3,3,2.5),850,3,(1,.38,.15))
light("Frontal glass strip",(-1,-5,1),300,2,(.9,.96,1))
bpy.ops.object.camera_add(location=(5,-7,3.3))
camera=bpy.context.object
camera.name="Preview camera"
camera.data.lens=56
scene.camera=camera
camera.rotation_euler=(Vector((0,-.35,.05))-camera.location).to_track_quat("-Z","Y").to_euler()

# GPU use is optional; small scene and denoising keep the 4GB budget modest.
try:
    preferences=bpy.context.preferences.addons["cycles"].preferences
    preferences.compute_device_type="OPTIX"
    preferences.get_devices()
    for device in preferences.devices:
        device.use=device.type=="OPTIX"
    if any(device.use for device in preferences.devices):
        scene.cycles.device="GPU"
except Exception:
    scene.cycles.device="CPU"

bpy.ops.wm.save_as_mainfile(filepath=str(BLEND))

# Join the export copy by assembly and material. The saved blend retains all objects.
for name,parent in groups.items():
    by_material={}
    for obj in list(parent.children):
        if obj.type=="MESH":
            key=obj.active_material.name if obj.active_material else "None"
            by_material.setdefault(key,[]).append(obj)
    for mat,objects in by_material.items():
        bpy.ops.object.select_all(action="DESELECT")
        for obj in objects:
            obj.select_set(True)
        bpy.context.view_layer.objects.active=objects[0]
        if len(objects) > 1:
            bpy.ops.object.join()
        joined=bpy.context.object
        joined.name=name+"__"+mat
        # Export all groups from a zero origin, matching browser animation adapters.
        bpy.context.scene.cursor.location=(0,0,0)
        bpy.ops.object.origin_set(type="ORIGIN_CURSOR")
        joined.select_set(False)

bpy.ops.object.select_all(action="DESELECT")
for parent in groups.values():
    parent.select_set(True)
    for child in parent.children:
        child.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(EXPORT),export_format="GLB",use_selection=True,
                          export_yup=True,export_apply=True,export_cameras=False,
                          export_lights=False,export_materials="EXPORT")

mesh_objects=[obj for obj in scene.objects if obj.type=="MESH"]
triangles=sum(sum(len(poly.vertices)-2 for poly in obj.data.polygons) for obj in mesh_objects)
manifest={
    "generator":"scripts/blender/build_cinema_camera.py",
    "blenderVersion":bpy.app.version_string,
    "opticalAxis":"+Z",
    "units":"relative scene units",
    "engineeringAccuracy":"Illustrative original mechanism, not an engineering model",
    "assemblies":{name:{"node":name,"origin":[0,0,0]} for name in groups},
    "materials":[mat.name for mat in bpy.data.materials if mat.users],
    "meshCount":len(mesh_objects),
    "triangles":triangles,
    "bytes":EXPORT.stat().st_size,
    "previews":["assembled.png","lens.png","exploded.png"],
}
(EXPORT.parent/"cinema-camera.manifest.json").write_text(json.dumps(manifest,indent=2),encoding="utf8")

if "--skip-previews" not in sys.argv:
    for label,location,target in [
        ("assembled",(5,-7,3.3),(0,-.35,.05)),
        ("lens",(2,-6,1.65),(0,-1.4,0)),
        ("exploded",(6,-9,3),(0,-1.2,.1)),
    ]:
        if label=="exploded":
            for name,dz in {"barrel":.7,"focus":.8,"apertureRing":.5,"frontGlass":1.65,
                            "optics":1.25,"opticA":.95,"opticB":.5,"iris":.35,"sensor":-.2,"rear":-.65}.items():
                groups[name].location.y=-dz
            groups["panelRight"].location.x=.9
            groups["panelLeft"].location.x=-.9
            groups["handle"].location.z=.6
        camera.location=location
        camera.rotation_euler=(Vector(target)-camera.location).to_track_quat("-Z","Y").to_euler()
        scene.render.filepath=str(PREVIEW/(label+".png"))
        bpy.ops.render.render(write_still=True)
print("CAMERA_EXPORT",json.dumps(manifest))
