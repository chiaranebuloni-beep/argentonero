"""Codifica i fotogrammi in video con Blender (niente ffmpeg esterno).
Blender -b -P encode_video.py -- <cartella_frame> <file_uscita> <mp4|webm>"""
import bpy, sys, os, glob
frames_d, out, kind = sys.argv[sys.argv.index('--') + 1:][:3]
files = sorted(glob.glob(os.path.join(frames_d, '*.png')))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.resolution_x = sc.render.resolution_y = 720
sc.render.resolution_percentage = 100
sc.render.fps = 30
sc.frame_start, sc.frame_end = 1, len(files)
sc.sequence_editor_create()
strip = sc.sequence_editor.strips.new_image('f', files[0], 1, 1)
for f in files[1:]:
    strip.elements.append(os.path.basename(f))
r = sc.render
r.image_settings.media_type = 'VIDEO'
r.image_settings.file_format = 'FFMPEG'
ff = r.ffmpeg
if kind == 'webm':
    ff.format = 'WEBM'; ff.codec = 'WEBM'
else:
    ff.format = 'MPEG4'; ff.codec = 'H264'
ff.constant_rate_factor = 'MEDIUM'
ff.ffmpeg_preset = 'GOOD'
r.filepath = out
bpy.ops.render.render(animation=True)
print('fatto', out)
