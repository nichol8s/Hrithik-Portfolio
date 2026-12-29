"""Reproducible local portrait segmentation + foreground matting. No generative reconstruction."""
from pathlib import Path
import shutil
import numpy as np
from scipy.ndimage import binary_erosion, binary_dilation
from pymatting import estimate_alpha_cf, estimate_foreground_ml, ichol
from PIL import Image, ImageOps, ImageDraw
from rembg import new_session

root = Path(__file__).resolve().parents[1]
folder = root / 'public/media/portrait'
source = folder / 'hrithik-main.jpeg'
shutil.copyfile(source, folder / 'hrithik-original.jpg')
original = Image.open(source).convert('RGB')
session = new_session('u2net_human_seg', providers=['CPUExecutionProvider'])
# Bound the sparse solve for a 16 GB laptop; refine RGB from the original photograph.
work = original.copy()
work.thumbnail((1000,1000))
mask = np.asarray(session.predict(work)[0], dtype=float) / 255
fg = binary_erosion(mask > .94, iterations=2)
bg = binary_erosion(mask < .06, iterations=2)
# White studio background trapped between curls must be treated as background too.
colors = np.asarray(work)
yy, xx = np.mgrid[:work.height,:work.width]
protect = ((yy > work.height*.34) & (xx > work.width*.34) & (xx < work.width*.64)) | (yy > work.height*.64)
white = (colors.min(axis=2)>190) & (np.ptp(colors.astype(float),axis=2)<42) & ~protect
connected = white | bg
bg = bg | binary_erosion(connected,iterations=1)
fg = fg & ~binary_dilation(connected,iterations=2)
trimap = np.full(mask.shape, .5)
trimap[fg] = 1
trimap[bg] = 0
rgb = np.asarray(work, dtype=float) / 255
alpha = estimate_alpha_cf(rgb, trimap, preconditioner=lambda a: ichol(a, max_nnz=10000000))
foreground = estimate_foreground_ml(rgb, alpha)
# Upsample the matte, preserving original face, glasses and clothing RGB in opaque regions.
aimage = Image.fromarray(np.uint8(np.clip(alpha,0,1)*255)).resize(original.size, Image.Resampling.LANCZOS)
fimage = Image.fromarray(np.uint8(np.clip(foreground,0,1)*255)).resize(original.size, Image.Resampling.LANCZOS)
afull = np.asarray(aimage,dtype=float)/255
original_rgb = np.asarray(original,dtype=float)
corrected = np.asarray(fimage,dtype=float)
weight = np.clip((afull-.75)/.2,0,1)[...,None]
result = np.uint8(np.clip(original_rgb*weight+corrected*(1-weight),0,255))
cutout = Image.fromarray(result).convert('RGBA')
cutout.putalpha(aimage)
# Keep a tight crop, with clear space around the actual hair silhouette.
box = cutout.getchannel('A').getbbox()
box = (max(0, box[0]-16), max(0, box[1]-16), min(original.width, box[2]+16), original.height)
cutout = cutout.crop(box)
cutout.save(folder / 'hrithik-cutout.png', optimize=True)
cutout.save(folder / 'hrithik-cutout.webp', quality=93, method=6, exact=True)
mono = ImageOps.grayscale(cutout).convert('RGBA')
mono.putalpha(cutout.getchannel('A'))
mono.save(folder / 'hrithik-cutout-mono.webp', quality=92, method=6, exact=True)
thumb = cutout.copy()
thumb.thumbnail((550,550))
sheet = Image.new('RGB',(1800,640))
for i, bg in enumerate(['#090909','#777777','#aa643b']):
 panel = Image.new('RGBA',(600,640),bg)
 panel.alpha_composite(thumb,((600-thumb.width)//2,640-thumb.height))
 ImageDraw.Draw(panel).text((24,24),bg,fill='white')
 sheet.paste(panel.convert('RGB'),(i*600,0))
sheet.save(root/'docs/phase7/portrait-matting-review.jpg',quality=95)
print('CUTOUT_OK',cutout.size, 'alpha',cutout.getchannel('A').getextrema())
