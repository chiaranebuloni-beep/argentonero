"""Fede Maglia Marina (Argento Nero) - modello 3D procedurale.
Uso:  /Applications/Blender.app/Contents/MacOS/Blender -b -P tools/blender/maglia_marina.py -- <cartella_uscita>
Produce: maglia-marina.glb (anello in piedi, pronto per il sito) e render-maglia-marina.png (controllo).
Misure in mm (1 unità Blender = 1 mm, poi il GLB è scalato in metri x 0.001)."""
import bpy, bmesh, math, sys, os
from mathutils import Vector

out_dir = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '/tmp'
os.makedirs(out_dir, exist_ok=True)

# ---------- pulizia scena ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

# ---------- parametri (da foto: 6 maglie, fascia ~5 mm, diametro interno ~17 mm) ----------
N = 6                      # maglie
R_IN = 8.7                 # raggio interno
T = 3.5                    # spessore radiale della maglia
W = 5.3                    # larghezza (lungo l'asse del dito)
L = 8.8                    # lunghezza della maglia (tangente)
R_C = R_IN + T / 2         # raggio del centro maglia
EYE_X = L / 2 - 1.15        # posizione degli occhielli
EYE_R = 0.66

# ---------- materiale argento anticato ----------
mat = bpy.data.materials.new('Argento925')
mat.use_nodes = True
b = mat.node_tree.nodes['Principled BSDF']
b.inputs['Base Color'].default_value = (0.80, 0.80, 0.82, 1)
b.inputs['Metallic'].default_value = 1.0
b.inputs['Roughness'].default_value = 0.18

def shade_smooth(obj):
    for p in obj.data.polygons:
        p.use_smooth = True

# ---------- maglia a chicco ----------
def make_bean():
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1)
    o = bpy.context.active_object
    o.scale = (L / 2, T / 2, W / 2)           # X tangente, Y radiale, Z asse dito
    bpy.ops.object.transform_apply(scale=True)
    # lieve "cuscino": schiaccia leggermente ai bordi per una forma più piena
    me = o.data
    for v in me.vertices:
        x, y, z = v.co
        k = 1 + 0.10 * (1 - (x / (L / 2)) ** 2)
        v.co.y = y * k
    # occhielli (fori radiali)
    for sx in (-EYE_X, EYE_X):
        bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=EYE_R, depth=T * 3, location=(sx, 0, 0), rotation=(math.pi / 2, 0, 0))
        c = bpy.context.active_object
        m = o.modifiers.new('hole', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = c; m.solver = 'EXACT'
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier='hole')
        bpy.data.objects.remove(c, do_unlink=True)
    # arrotonda con una suddivisione
    sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = 1; sub.render_levels = 1
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier='sub')
    shade_smooth(o)
    o.data.materials.clear(); o.data.materials.append(mat)
    for pg in o.data.polygons: pg.material_index = 0
    return o

# ---------- anellino di collegamento (ovale) ----------
def make_connector():
    pitch = 2 * math.pi * R_C / N
    gap = pitch - 2 * EYE_X                    # distanza tra gli occhielli di due maglie vicine
    a, bb, wire = gap / 2 + 0.55, 1.35, 0.40
    cu = bpy.data.curves.new('conn', 'CURVE'); cu.dimensions = '3D'
    sp = cu.splines.new('POLY'); M = 48
    sp.points.add(M - 1); sp.use_cyclic_u = True
    for i in range(M):
        t = 2 * math.pi * i / M
        sp.points[i].co = (a * math.cos(t), bb * math.sin(t), 0, 1)
    cu.bevel_depth = wire; cu.bevel_resolution = 6; cu.resolution_u = 6
    ob = bpy.data.objects.new('conn', cu)
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.convert(target='MESH')
    ob = bpy.context.active_object
    shade_smooth(ob)
    ob.data.materials.append(mat)
    return ob

bean = make_bean()
conn = make_connector()

parts = []
for k in range(N):
    th = 2 * math.pi * k / N
    c = bean.copy(); c.data = bean.data.copy(); bpy.context.collection.objects.link(c)
    c.location = (R_C * math.cos(th), R_C * math.sin(th), 0)
    c.rotation_euler = (0, 0, th + math.pi / 2)
    parts.append(c)
    th2 = th + math.pi / N
    d = conn.copy(); d.data = conn.data.copy(); bpy.context.collection.objects.link(d)
    d.location = (R_C * math.cos(th2), R_C * math.sin(th2), 0)
    d.rotation_euler = (0, 0, th2 + math.pi / 2)
    parts.append(d)
bpy.data.objects.remove(bean, do_unlink=True)
bpy.data.objects.remove(conn, do_unlink=True)

# unisci tutto in un solo oggetto
bpy.ops.object.select_all(action='DESELECT')
for p in parts: p.select_set(True)
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.join()
ring = bpy.context.active_object
ring.name = 'FedeMagliaMarina'
# anello in piedi: l'asse del dito diventa orizzontale (si ruota attorno alla verticale)
ring.rotation_euler = (math.pi / 2, 0, 0)
bpy.ops.object.transform_apply(rotation=True)
# poggia a terra e centra
bb = [ring.matrix_world @ Vector(c) for c in ring.bound_box]
zmin = min(v.z for v in bb)
ring.location.z -= zmin
bpy.ops.object.transform_apply(location=True)
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
ring.location = (0, 0, 0)
bpy.ops.object.transform_apply(location=True)

# ---------- export GLB (scala in metri) ----------
bpy.ops.object.select_all(action='DESELECT'); ring.select_set(True)
ring.scale = (0.001, 0.001, 0.001); bpy.ops.object.transform_apply(scale=True)
glb = os.path.join(out_dir, 'maglia-marina.glb')
bpy.ops.export_scene.gltf(filepath=glb, use_selection=True, export_format='GLB', export_apply=True, export_yup=True)
ring.scale = (1000, 1000, 1000); bpy.ops.object.transform_apply(scale=True)

# ---------- render di controllo ----------
scene.render.engine = 'CYCLES'
scene.cycles.samples = 64
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 900
scene.render.film_transparent = False
w = bpy.data.worlds.new('w'); scene.world = w; w.use_nodes = True
nt = w.node_tree; nt.nodes.clear()
out = nt.nodes.new('ShaderNodeOutputWorld'); bg = nt.nodes.new('ShaderNodeBackground')
tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
ramp = nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], ramp.inputs[0])
ramp.color_ramp.elements[0].position = 0.46; ramp.color_ramp.elements[0].color = (0.004, 0.004, 0.005, 1)
ramp.color_ramp.elements[1].position = 0.62; ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1)
nt.links.new(ramp.outputs['Color'], bg.inputs['Color']); bg.inputs['Strength'].default_value = 2.2
nt.links.new(bg.outputs['Background'], out.inputs['Surface'])

def area(loc, size, energy):
    bpy.ops.object.light_add(type='AREA', location=loc)
    l = bpy.context.active_object; l.data.size = size; l.data.energy = energy
    l.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((40, -50, 60), 40, 9000); area((-60, -20, 30), 30, 5000); area((0, 60, 40), 40, 4000)

bpy.ops.object.camera_add(location=(34, -46, 22))
cam = bpy.context.active_object; scene.camera = cam
cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
cam.data.lens = 85
scene.render.filepath = os.path.join(out_dir, 'render-maglia-marina.png')
bpy.ops.render.render(write_still=True)
print('FATTO', glb)
