import bpy
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[2]
bpy.ops.wm.open_mainfile(filepath=str(root/'assets/blender/cinema-camera.blend'))
scene=bpy.context.scene
for name in ['body','panelLeft','panelRight','lensMount','barrel','focus','apertureRing','frontGlass','optics','opticA','opticB','iris','sensor','rear','handle','grip']:
 obj=bpy.data.objects.get(name)
 if obj: obj.location=(0,0,0)
scene.camera.location=(5,-7,3.3)
scene.camera.rotation_euler=(Vector((0,-.35,.05))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
scene.render.engine='CYCLES'
scene.cycles.samples=12
scene.render.resolution_x=1000
scene.render.resolution_y=760
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGBA'
scene.render.filepath=str(root/'assets/blender/previews/fallback-transparent.png')
bpy.ops.render.render(write_still=True)
