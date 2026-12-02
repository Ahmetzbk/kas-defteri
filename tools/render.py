# Renders the Z-Anatomy muscle model (CC BY-SA 4.0) as a turntable: a grey shading pass (sNNN.png) and
# a muscle id pass (iNNN.png, value = id * 8) for every angle.
# python -I render.py <Startup.blend> <out dir> <angles,comma> <height px> <samples> [--idonly]
import bpy, sys, re, math, os
import numpy as np
from mathutils import Vector

blend, out = sys.argv[1], sys.argv[2]
angles = [float(a) for a in sys.argv[3].split(",")]
H, spp = int(sys.argv[4]), int(sys.argv[5])
bpy.ops.wm.open_mainfile(filepath=blend, use_scripts=False, load_ui=False)

G = [
    (1, ["Clavicular head of pectoralis"]),
    (2, ["Sternocostal head of pect", "Abdominal part of pect", "Pectoralis minor"]),
    (3, ["Clavicular part of deltoid"]),
    (4, ["Acromial part of deltoid"]),
    (5, ["spinal part of deltoid"]),
    (6, ["head of biceps brachii"]),
    (7, ["Brachialis muscle", "Coracobrachialis"]),
    (8, ["Long head of triceps"]),
    (9, ["(Lateral|Medial) head of triceps"]),
    (10, ["[Ff]lexor carpi", "Flexor digitorum profundus", "flexor digitorum superficialis",
          "Flexor pollicis longus", "Palmaris longus", "pronator teres", "Pronator quad"]),
    (11, ["Brachioradialis", "[Ee]xtensor carpi", "Extensor digitorum$", "Extensor digiti minimi",
          "Extensor indicis", "Extensor pollicis", "Abductor pollicis longus", "Anconeus", "Supinator$"]),
    # the source names the trapezius' parts the other way round: "Ascending" is the neck's
    (12, ["Ascending part of trap"]),
    (13, ["Transverse part of trap", "Descending part of trap", "Rhomboid"]),
    (14, ["Latissimus", "Teres major"]),
    (15, ["Infraspinatus", "Teres minor", "Supraspinatus"]),
    (16, ["Iliocostalis (lumborum|thoracis)", "Longissimus thoracis", "Spinalis thoracis",
          "Multifidus (lumborum|thoracis)", "Quadratus lumborum"]),
    (17, ["Rectus abdominis", "Pyramidalis"]),
    (18, ["abdominal oblique", "Transversus abdominis"]),
    (19, ["Serratus anterior"]),
    (20, ["Gluteus maximus"]),
    (21, ["Gluteus (medius|minimus)", "Tensor fasciae latae"]),
    (22, ["Rectus femoris"]),
    (23, ["Vastus"]),
    (24, ["head of biceps femoris", "Semitendinosus", "Semimembranosus"]),
    (25, ["Adductor (longus|magnus|brevis|minimus)", "Gracilis", "Pectineus"]),
    (26, ["head of gastrocnemius"]),
    (27, ["Soleus"]),
    (28, ["Tibialis anterior", "Fibularis", "^Extensor digitorum longus", "Extensor hallucis longus"]),
    (29, ["Sartorius"]),
]
KEEP_TENDON = re.compile(r"Calcaneal tendon|Iliotibial|Linea alba|Epicranial|Palmar aponeurosis|Tendon of extensor")
SKIP = re.compile(r"[Bb]ursa|[Ff]asciae?\b(?! latae)|septum|sheath|retinaculum|ligament|Platysma|Trochlea|"
                  r"pharyng|Pubo|oblique muscle|Serratus posterior|Levator palp|arch|Plantar aponeurosis|"
                  r"tendinous|Superior rectus|Inferior rectus|Lateral rectus|Medial rectus")
src = []
for o in bpy.data.objects:
    if o.type != "MESH":
        continue
    cs = [c.name for c in o.users_collection]
    n = o.name
    if "4: Muscular system" in cs:
        if not (n.endswith((".l", ".r")) or n == "Linea alba"):
            continue
        b = re.sub(r"\.[lr]$", "", n).strip("()")
        abd = "abdominal oblique" in b
        if SKIP.search(b) and not KEEP_TENDON.search(b) and not abd and "Tensor" not in b:
            continue
        gid = 0
        for g, rs in G:
            if any(re.search(r, b) for r in rs):
                gid = g
                break
        src.append((o, "t" if KEEP_TENDON.search(b) else "m", gid))
    elif "1: Skeletal system" in cs and len(o.data.polygons) > 60 and not re.search(r"\.[jigst]$", n):
        src.append((o, "b", 0))
    elif re.match(r"(Cornea|Sclera|Eyeball|Auricular cart|Major alar|Lateral process of|Minor alar|Septal nasal|"
                  r"Cartilage of auricle)", n) and not re.search(r"\.[jigst]$", n):
        src.append((o, "b", 0))

dg = bpy.context.evaluated_depsgraph_get()
sc = bpy.data.scenes.new("R")


def mat(name, shade, fiber):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    o = nt.nodes.new("ShaderNodeOutputMaterial")
    p = nt.nodes.new("ShaderNodeBsdfPrincipled")
    p.inputs["Roughness"].default_value = 0.5
    p.inputs["Specular IOR Level"].default_value = 0.42
    nt.links.new(p.outputs[0], o.inputs[0])
    p.inputs["Base Color"].default_value = (shade, shade, shade, 1)
    if fiber:
        a = nt.nodes.new("ShaderNodeAttribute")
        a.attribute_name = "fib"
        n = nt.nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value = 1
        n.inputs["Detail"].default_value = 3
        nt.links.new(a.outputs["Vector"], n.inputs["Vector"])
        r = nt.nodes.new("ShaderNodeMapRange")
        r.inputs[1].default_value = 0.3
        r.inputs[2].default_value = 0.7
        r.inputs[3].default_value = shade * 0.72
        r.inputs[4].default_value = shade * 1.08
        nt.links.new(n.outputs["Fac"], r.inputs[0])
        c = nt.nodes.new("ShaderNodeCombineColor")
        for i in range(3):
            nt.links.new(r.outputs[0], c.inputs[i])
        nt.links.new(c.outputs[0], p.inputs["Base Color"])
        b = nt.nodes.new("ShaderNodeBump")
        b.inputs["Strength"].default_value = 0.45
        b.inputs["Distance"].default_value = 0.0012
        nt.links.new(n.outputs["Fac"], b.inputs["Height"])
        nt.links.new(b.outputs[0], p.inputs["Normal"])
    return m


flats = {}


def fid(v):
    if v not in flats:
        m = bpy.data.materials.new("id%d" % v)
        m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        o = nt.nodes.new("ShaderNodeOutputMaterial")
        e = nt.nodes.new("ShaderNodeEmission")
        e.inputs[0].default_value = (v * 8 / 255,) * 3 + (1,)
        nt.links.new(e.outputs[0], o.inputs[0])
        flats[v] = m
    return flats[v]


# the skin of BodyParts3D (CC BY 4.0) gives the head, hands and feet a plain mannequin surface
SKIN = os.environ.get("SKIN")


def rectus_width(objs_):
    """half width of the rectus abdominis by height (1 cm bins)"""
    d = {}
    for o_, k_, g_ in objs_:
        if g_ != 17:
            continue
        for v in o_.data.vertices:
            q = o_.matrix_world @ v.co
            b = int(q.z * 100)
            d[b] = max(d.get(b, 0), abs(q.x))
    return d


RW = rectus_width([x for x in src if "Rectus abdominis" in x[0].name])
RZ = sorted(RW)
RX = np.convolve(np.pad([RW[z] for z in RZ], 2, "edge"), np.ones(5) / 5, "valid")
M_m, M_t, M_b = mat("M", 0.62, True), mat("T", 0.70, False), mat("B", 0.60, False)
ZL = float(os.environ.get("ZL", "1.3"))
objs = []
lo = np.array([9e9] * 3)
hi = -lo
for o, k, g in src:
    try:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    except Exception:
        continue
    if not me or len(me.polygons) == 0:
        continue
    tend = [("endon" in (m.name if m else "")) for m in me.materials]
    me.transform(o.matrix_world)
    if o.matrix_world.determinant() < 0:
        me.flip_normals()
    n = len(me.vertices)
    co = np.empty(n * 3, np.float32)
    me.vertices.foreach_get("co", co)
    co = co.reshape(-1, 3)
    if SKIN and (co.min(0)[2] + co.max(0)[2]) / 2 > 1.545:
        continue  # the head is the skin's
    if g == 18:  # sink the rectus sheath, so that the rectus itself is seen
        w_ = np.interp(co[:, 2] * 100, RZ, RX)
        co[:, 1] += np.where(co[:, 1] < 0, 0.035 * np.clip((w_ * 0.985 - np.abs(co[:, 0])) / 0.012, 0, 1), 0)
        me.vertices.foreach_set("co", co.astype(np.float32).ravel())
    lo = np.minimum(lo, co.min(0))
    hi = np.maximum(hi, co.max(0))
    np_ = len(me.polygons)
    mi = np.empty(np_, np.int32)
    me.polygons.foreach_get("material_index", mi)
    isT = np.array([tend[i] if i < len(tend) else False for i in mi]) if k == "m" else np.zeros(np_, bool)
    cent = np.empty(np_ * 3, np.float32)
    me.polygons.foreach_get("center", cent)
    cent = cent.reshape(-1, 3)
    me.materials.clear()
    if k == "m":
        base = g or 30
        pid = np.where(isT, 31, base)
        if g == 14:  # the lat's lumbar aponeurosis stands for the lower back
            z, x = cent[:, 2], np.abs(cent[:, 0])
            lum = x < 0.068 * np.minimum(1, np.minimum((1.19 - z) / 0.10, (z - 0.92) / 0.05))
            pid = np.where(lum | (isT & (z < 1.2) & (x < 0.1)), 16, pid)
            isT = isT & (pid != 16)
        vis = np.where(isT, 1, 0)
        sh = [M_m, M_t]
        c = co - co.mean(0)
        w, V = np.linalg.eigh(c.T @ c)
        f = (c @ V[:, ::-1]) * np.array([18, 420, 420])
        at = me.attributes.new("fib", "FLOAT_VECTOR", "POINT")
        at.data.foreach_set("vector", f.astype(np.float32).ravel())
    else:
        pid = np.full(np_, 31 if k == "t" else 30)
        vis = np.zeros(np_, int)
        sh = [M_t if k == "t" else M_b]
    me.polygons.foreach_set("use_smooth", np.ones(np_, bool))
    no = bpy.data.objects.new(o.name + "_R", me)
    sc.collection.objects.link(no)
    objs.append((no, me, vis.astype(np.int32), pid, sh))
if SKIN:
    V_, F_ = [], []
    # the skin, then the whole parts that go with the head (ears, eyes)
    full = []
    for path in [SKIN] + [os.path.join(os.path.dirname(SKIN), f) for f in ("FJ2811.obj", "FJ1317.obj", "FJ1368.obj")]:
      v0 = len(V_)
      full.append(len(F_))
      for line in open(path):
        if line.startswith("v "):
            V_.append([float(t) / 1000 for t in line.split()[1:4]])
        elif line.startswith("f "):
            F_.append([int(t.split("/")[0]) - 1 + v0 for t in line.split()[1:4]])
    V_ = np.array(V_, np.float64)
    F_ = np.array(F_)
    import json

    # fitted on the two models' shared bones (head, each hand, each foot)
    fit = json.load(open(os.environ["FIT"]))
    for k, t in fit.items():
        Q = (t["s"] * (np.array(t["R"]) @ (V_ - np.array(t["p0"])).T)).T + np.array(t["q0"])
        c = Q[F_].mean(1)
        sx = 1 if k.endswith("l") else -1
        if k == "head":
            m = (c[:, 2] > 1.497 + 0.36 * (c[:, 1] + 0.075)) & (c[:, 2] > 1.49)
            m[full[1]:] = True
        elif k.startswith("hand"):
            m = (c[:, 0] * sx > 0.2) & (c[:, 2] < 0.868)
        else:
            m = (c[:, 0] * sx > 0) & (c[:, 2] < 0.105)
        f2 = F_[m]
        u, inv = np.unique(f2, return_inverse=True)
        me = bpy.data.meshes.new("skin" + k)
        me.from_pydata(Q[u].tolist(), [], inv.reshape(-1, 3).tolist())
        me.polygons.foreach_set("use_smooth", np.ones(len(f2), bool))
        no = bpy.data.objects.new("skin_" + k, me)
        sc.collection.objects.link(no)
        q = Q[u]
        lo, hi = np.minimum(lo, q.min(0)), np.maximum(hi, q.max(0))
        objs.append((no, me, np.zeros(len(f2), np.int32), np.full(len(f2), 30), [M_b]))
print("OBJS", len(objs), "BOUNDS", lo, hi, flush=True)

ctr = (lo + hi) / 2
h = float(hi[2] - lo[2])
cam = bpy.data.cameras.new("c")
cam.type = "ORTHO"
cob = bpy.data.objects.new("c", cam)
sc.collection.objects.link(cob)
sc.camera = cob
W = int(os.environ.get("W", int(H * 0.56)))
cam.sensor_fit = "VERTICAL"
cam.ortho_scale = h * 1.03
cam.clip_end = 100 * h
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.resolution_percentage = 100
sc.render.film_transparent = True
sc.render.engine = "CYCLES"
pr = bpy.context.preferences.addons["cycles"].preferences
for t in ("OPTIX", "CUDA"):
    try:
        pr.compute_device_type = t
        pr.get_devices()
        for d in pr.devices:
            d.use = d.type == t
        sc.cycles.device = "GPU"
        break
    except Exception as e:
        print(e)
wd = bpy.data.worlds.new("w")
sc.world = wd
wd.use_nodes = True
bg = wd.node_tree.nodes["Background"]
bg.inputs[0].default_value = (1, 1, 1, 1)
bg.inputs[1].default_value = 0.3
rig = bpy.data.objects.new("rig", None)
sc.collection.objects.link(rig)
rig.location = Vector(ctr.tolist())


def sun(e, rx, rz, ang=12):
    l = bpy.data.lights.new("s", "SUN")
    l.energy = e
    l.angle = math.radians(ang)
    ob = bpy.data.objects.new("s", l)
    sc.collection.objects.link(ob)
    ob.parent = rig
    ob.rotation_euler = (math.radians(rx), 0, math.radians(rz))


sun(1.75, 48, -38)
sun(0.5, 60, 55, 30)
sun(1.5, 70, 150)
sun(1.3, 75, -150)
os.makedirs(out, exist_ok=True)


def place(a):
    r = math.radians(a)
    d = h * 3
    cob.location = Vector((ctr[0] + math.sin(r) * d, ctr[1] - math.cos(r) * d, ctr[2]))
    cob.rotation_euler = (math.pi / 2, 0, r)
    rig.rotation_euler = (0, 0, r)


def setmode(idm):
    for no, me, vis, pid, sh in objs:
        me.materials.clear()
        if idm:
            u = sorted(set(pid.tolist()))
            for v in u:
                me.materials.append(fid(v))
            me.polygons.foreach_set("material_index", np.array([u.index(p) for p in pid], np.int32))
        else:
            for m in sh:
                me.materials.append(m)
            me.polygons.foreach_set("material_index", vis)
        me.update()


sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.cycles.max_bounces = 4
if "--idonly" not in sys.argv:
    setmode(False)
    sc.view_settings.view_transform = "Standard"
    sc.cycles.samples = spp
    sc.cycles.use_denoising = True
    for a in angles:
        place(a)
        sc.render.filepath = os.path.join(out, "s%03d.png" % a)
        bpy.ops.render.render(write_still=True, scene="R")
        print("S", a, flush=True)
setmode(True)
sc.cycles.samples = 1
sc.cycles.use_denoising = False
sc.cycles.use_adaptive_sampling = False
sc.cycles.pixel_filter_type = "BOX"
sc.cycles.filter_width = 0.01
sc.view_settings.view_transform = "Raw"
for a in angles:
    place(a)
    sc.render.filepath = os.path.join(out, "i%03d.png" % a)
    bpy.ops.render.render(write_still=True, scene="R")
    print("I", a, flush=True)
