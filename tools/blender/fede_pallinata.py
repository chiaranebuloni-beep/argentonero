"""Fede Piccola Pallinata in Blender (unità = mm).
Uso: Blender -b -P fede_pallinata.py -- <modo: lines|real|still> <cartella> [primo] [ultimo]
  lines = solo il bozzetto (linee Freestyle su trasparente)
  real  = anello in argento (Cycles) su trasparente
  still = un solo fotogramma di prova (real) in <cartella>/still.png
"""
import bpy, bmesh, math, sys, os
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index('--') + 1:]
mode, outdir = argv[0], argv[1]
f0 = int(argv[2]) if len(argv) > 2 else 1
f1 = int(argv[3]) if len(argv) > 3 else 135
os.makedirs(outdir, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.frame_start, scene.frame_end = 1, 135
scene.render.fps = 30

# ---------- modello ----------
R_IN, R_OUT, W = 8.9, 10.0, 4.6
bm = bmesh.new()
prof = [bm.verts.new((-W/2, R_IN, 0)), bm.verts.new((-W/2, R_OUT, 0)), bm.verts.new((W/2, R_OUT, 0)), bm.verts.new((W/2, R_IN, 0))]
for i in range(4):
    bm.edges.new((prof[i], prof[(i+1) % 4]))
bmesh.ops.spin(bm, geom=bm.verts[:] + bm.edges[:], cent=(0, 0, 0), axis=(1, 0, 0), angle=math.tau, steps=160, use_merge=True)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
band = bpy.data.meshes.new('band'); bm.to_mesh(band); bm.free()
band_obj = bpy.data.objects.new('band', band); scene.collection.objects.link(band_obj)
for p in band.polygons:
    c = p.center
    r = math.hypot(c.y, c.z)
    p.material_index = 1 if r < R_IN + 0.05 else 0      # interno lucido, esterno ossidato
    p.use_smooth = True
mod = band_obj.modifiers.new('bev', 'BEVEL'); mod.width = 0.12; mod.segments = 3; mod.limit_method = 'ANGLE'

# palline: 3 file
bm = bmesh.new()
rows = [(-1.7, 0.0), (-0.85, 0.5), (0.0, 0.0), (0.85, 0.5), (1.7, 0.0)]
N = 48
for x, off in rows:
    for i in range(N):
        a = (i + off) / N * math.tau
        pos = Vector((x, math.cos(a) * (R_OUT + 0.12), math.sin(a) * (R_OUT + 0.12)))
        bmesh.ops.create_icosphere(bm, subdivisions=3, radius=0.43, matrix=Matrix.Translation(pos))
beads = bpy.data.meshes.new('beads'); bm.to_mesh(beads); bm.free()
for p in beads.polygons: p.use_smooth = True
beads_obj = bpy.data.objects.new('beads', beads); scene.collection.objects.link(beads_obj)

# ---------- materiali ----------
def metal(name, col, rough):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = col
    b.inputs['Metallic'].default_value = 1.0
    b.inputs['Roughness'].default_value = rough
    return m
silver = metal('silver', (0.80, 0.80, 0.82, 1), 0.30)
inner = metal('inner', (0.34, 0.34, 0.36, 1), 0.7)
dark = metal('dark', (0.09, 0.09, 0.095, 1), 0.5)
band.materials.append(dark); band.materials.append(inner)
beads.materials.append(silver)

if mode == 'lines':
    hold = bpy.data.materials.new('hold'); hold.use_nodes = True
    nt = hold.node_tree; nt.nodes.clear()
    o = nt.nodes.new('ShaderNodeOutputMaterial'); h = nt.nodes.new('ShaderNodeHoldout')
    nt.links.new(h.outputs[0], o.inputs['Surface'])
    for me in (band, beads):
        me.materials.clear(); me.materials.append(hold); 
        if me is band: me.materials.append(hold)
        for p in me.polygons: p.material_index = min(p.material_index, len(me.materials) - 1)

# ---------- scena ----------
holder = bpy.data.objects.new('holder', None); scene.collection.objects.link(holder)
band_obj.parent = holder; beads_obj.parent = holder
# anello "in piedi": asse lungo X, ruota attorno a Z
holder.rotation_euler = (0, 0, math.radians(30))
holder.keyframe_insert('rotation_euler', frame=1)
holder.rotation_euler = (0, 0, math.radians(64))
holder.keyframe_insert('rotation_euler', frame=135)
for fc in holder.animation_data.action.layers[0].strips[0].channelbags[0].fcurves if hasattr(holder.animation_data.action, 'layers') else holder.animation_data.action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation = 'BEZIER'

cam_data = bpy.data.cameras.new('cam'); cam_data.lens = 85
cam = bpy.data.objects.new('cam', cam_data); scene.collection.objects.link(cam)
cam.location = Vector((0, -92, 24)); 
look = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y'); cam.rotation_euler = look.to_euler()
scene.camera = cam

world = bpy.data.worlds.new('w'); scene.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.55, 0.56, 0.58, 1); bg.inputs[1].default_value = 0.9

def softbox(name, loc, size, energy, tgt=(0, 0, 0)):
    d = bpy.data.lights.new(name, 'AREA'); d.shape = 'RECTANGLE'; d.size, d.size_y = size; d.energy = energy
    o = bpy.data.objects.new(name, d); scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
softbox('key', (-60, -40, 60), (60, 40), 150000)
softbox('rim', (70, 30, 30), (20, 70), 120000)
softbox('fill', (30, -70, -10), (50, 20), 25000)
softbox('top', (0, 0, 90), (70, 70), 70000)

# ---------- render ----------
r = scene.render
r.resolution_x = r.resolution_y = int(os.environ.get('RES', 800))
r.film_transparent = True
scene.view_settings.view_transform = 'Standard'
scene.view_settings.look = 'None'
scene.view_settings.exposure = 0.0
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
if mode in ('lines',):
    r.engine = 'BLENDER_EEVEE'
    r.use_freestyle = True
    vl = scene.view_layers[0]
    vl.use_freestyle = True
    ls = vl.freestyle_settings.linesets.new('l') if not vl.freestyle_settings.linesets else vl.freestyle_settings.linesets[0]
    ls.select_silhouette = True; ls.select_crease = True; ls.select_border = True
    vl.freestyle_settings.crease_angle = math.radians(110)
    if ls.linestyle is None: ls.linestyle = bpy.data.linestyles.new('pencil')
    st = ls.linestyle; st.color = (0.93, 0.91, 0.88); st.thickness = 2.0
    r.line_thickness_mode = 'ABSOLUTE'
else:
    r.engine = 'CYCLES'
    c = scene.cycles; c.samples = 48; c.use_denoising = True; c.device = 'CPU'
    c.max_bounces = 8
if mode == 'spin':
    holder.animation_data_clear()
    for f in range(f0, f1 + 1):
        holder.rotation_euler = (0, 0, math.radians(4 * (f - 1)))
        r.filepath = os.path.join(outdir, f'{f:04d}.png')
        bpy.ops.render.render(write_still=True)
elif mode == 'still' and os.environ.get('ANGLE'):
    holder.animation_data_clear()
    holder.rotation_euler = (0, 0, math.radians(float(os.environ['ANGLE'])))
    r.filepath = os.path.join(outdir, 'pose.png'); bpy.ops.render.render(write_still=True)
elif mode == 'still':
    scene.frame_set(int(os.environ.get('STILLF', 60)))
    r.filepath = os.path.join(outdir, 'still%s.png' % os.environ.get('STILLF', 60)); bpy.ops.render.render(write_still=True)
else:
    for f in range(f0, f1 + 1):
        scene.frame_set(f)
        r.filepath = os.path.join(outdir, f'{f:04d}.png')
        bpy.ops.render.render(write_still=True)
