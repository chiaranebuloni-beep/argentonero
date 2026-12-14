"""Fede piccola pallinata (Argento Nero) - modello 3D procedurale, approssimato dalle foto.
Uso: /Applications/Blender.app/Contents/MacOS/Blender -b -P tools/blender/pallinata.py -- <cartella_uscita>
Produce pallinata.glb (anello in piedi, asse del dito = X) e render-pallinata.png. Misure in mm."""
import bpy, bmesh, math, sys, os
from mathutils import Vector

out_dir = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '/tmp'
os.makedirs(out_dir, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

R_IN = 8.6; W = 3.8; T = 1.0          # raggio interno, larghezza fascia, spessore
BALL = 0.55; PITCH = 1.12             # raggio palline, passo
ROWS = [-1.1, 0.0, 1.1]               # file lungo l'asse del dito
N = int(2 * math.pi * (R_IN + T) / PITCH)

def material(name, col, rough, metal=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = col
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    return m
dark = material('Anticato', (0.07, 0.07, 0.08, 1), 0.42)
silver = material('Argento925', (0.86, 0.86, 0.88, 1), 0.16)

# fascia (cilindro cavo) lungo X
bm = bmesh.new()
seg = 160
for rr in (R_IN, R_IN + T):
    pass
verts = {}
for i in range(seg):
    a = 2 * math.pi * i / seg
    for xi, x in enumerate((-W / 2, W / 2)):
        for ri, r in enumerate((R_IN, R_IN + T)):
            verts[(i, xi, ri)] = bm.verts.new((x, r * math.cos(a), r * math.sin(a)))
for i in range(seg):
    j = (i + 1) % seg
    for xi in (0, 1):   # facce interna / esterna
        pass
    bm.faces.new([verts[(i, 0, 1)], verts[(j, 0, 1)], verts[(j, 1, 1)], verts[(i, 1, 1)]])   # esterna
    bm.faces.new([verts[(i, 1, 0)], verts[(j, 1, 0)], verts[(j, 0, 0)], verts[(i, 0, 0)]])   # interna
    bm.faces.new([verts[(i, 0, 0)], verts[(j, 0, 0)], verts[(j, 0, 1)], verts[(i, 0, 1)]])   # lato -x
    bm.faces.new([verts[(i, 1, 1)], verts[(j, 1, 1)], verts[(j, 1, 0)], verts[(i, 1, 0)]])   # lato +x
me = bpy.data.meshes.new('fascia'); bm.to_mesh(me); bm.free()
band = bpy.data.objects.new('fascia', me); scene.collection.objects.link(band)
band.data.materials.append(dark)
for p in me.polygons: p.use_smooth = True

# palline d'argento in 3 file sfalsate
bm = bmesh.new()
for ri, x in enumerate(ROWS):
    for k in range(N):
        a = 2 * math.pi * (k + (0.5 if ri == 1 else 0)) / N
        r = R_IN + T + BALL * 0.25
        c = Vector((x, r * math.cos(a), r * math.sin(a)))
        bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=8, radius=BALL,
                                  matrix=__import__('mathutils').Matrix.Translation(c))
me2 = bpy.data.meshes.new('palline'); bm.to_mesh(me2); bm.free()
balls = bpy.data.objects.new('palline', me2); scene.collection.objects.link(balls)
balls.data.materials.append(silver)
for p in me2.polygons: p.use_smooth = True

# unisco in un solo oggetto (2 materiali)
bpy.ops.object.select_all(action='DESELECT')
band.select_set(True); balls.select_set(True); bpy.context.view_layer.objects.active = band
bpy.ops.object.join()
ring = bpy.context.active_object; ring.name = 'pallinata'
bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
ring.location = (0, 0, 0); bpy.ops.object.transform_apply(location=True)

# export GLB in metri
ring.scale = (0.001,) * 3; bpy.ops.object.transform_apply(scale=True)
glb = os.path.join(out_dir, 'pallinata.glb')
bpy.ops.export_scene.gltf(filepath=glb, use_selection=True, export_format='GLB', export_apply=True, export_yup=True)
ring.scale = (1000,) * 3; bpy.ops.object.transform_apply(scale=True)

# render di controllo
scene.render.engine = 'CYCLES'; scene.cycles.samples = 48; scene.cycles.use_denoising = True
scene.render.resolution_x = 700; scene.render.resolution_y = 700
w = bpy.data.worlds.new('w'); scene.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.02, 0.02, 0.022, 1)
def area(loc, size, energy):
    bpy.ops.object.light_add(type='AREA', location=loc)
    l = bpy.context.active_object; l.data.size = size; l.data.energy = energy
    l.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((40, -40, 50), 40, 9000); area((-50, 20, 20), 30, 5000); area((0, 50, 30), 40, 4000)
bpy.ops.object.camera_add(location=(14, -42, 16))
cam = bpy.context.active_object; scene.camera = cam
cam.rotation_euler = (Vector((0, 0, 0)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); cam.data.lens = 85
scene.render.filepath = os.path.join(out_dir, 'render-pallinata.png')
bpy.ops.render.render(write_still=True)
print('FATTO', glb)
