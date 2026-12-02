# Builds the mascot's body from the MakeHuman base mesh (CC0): macro targets, reduced skeleton, skin weights,
# shorts. Writes body.npz. python -I govde.py <mh dir> <out.npz> [kiz]   (kiz: the girl's body)
import sys, json, numpy as np
mh, out = sys.argv[1], sys.argv[2]
KIZ = 'kiz' in sys.argv
V, T, F, FT, g = [], [], {}, {}, None
for l in open(mh + '/base.obj'):
    p = l.split()
    if not p: continue
    if p[0] == 'v': V.append([float(x) for x in p[1:4]])
    elif p[0] == 'vt': T.append([float(x) for x in p[1:3]])
    elif p[0] == 'g': g = p[1]
    elif p[0] == 'f':
        c = [q.split('/') for q in p[1:]]
        F.setdefault(g, []).append([int(q[0]) - 1 for q in c])
        FT.setdefault(g, []).append([int(q[1]) - 1 for q in c])
V, T = np.array(V), np.array(T)
def target(n, w):
    for l in open(mh + '/' + n + '.target'):
        if l[0] == '#': continue
        p = l.split()
        if len(p) == 4: V[int(p[0])] += w * np.array([float(x) for x in p[1:]])
if KIZ:  # athletic: a strong back and legs, a soft line at the waist
    M = 0.55
    target('caucasian-female-young', 1)
    target('universal-female-young-averagemuscle-averageweight', 1 - M)
    target('universal-female-young-maxmuscle-averageweight', M)
    target('female-young-averagemuscle-averageweight-idealproportions', 0.6)
    target('female-young-averagemuscle-averageweight-mincup-maxfirmness', 0.35)
    target('buttocks-volume-incr', 0.3)
    target('hip-scale-horiz-incr', 0.15)
    for s in 'lr':
        for n, w in [('lowerleg-muscle', 0.35), ('upperarm-muscle', 0.35), ('upperarm-shoulder-muscle', 0.35), ('upperleg-muscle', 0.45), ('lowerarm-muscle', 0.2)]:
            target('%s-%s-incr' % (s, n), w)
    for n, w in [('stomach-tone', 0.6), ('torso-muscle-dorsi', 0.2)]:
        target(n + '-incr', w)
else:
    M = 1.2
    target('caucasian-male-young', 1)
    target('universal-male-young-maxmuscle-averageweight', M)
    target('male-young-maxmuscle-averageweight-idealproportions', 0.7)
    # the artist sheet's build (ref/maskot.png): broad shoulders and chest, narrow waist, thick arms and calves
    for s in 'lr':
        for n, w in [('lowerarm-muscle', 0.9), ('lowerleg-muscle', 0.75), ('upperarm-muscle', 1), ('upperarm-shoulder-muscle', 0.8), ('upperleg-muscle', 0.3),
                     ('lowerarm-scale-horiz', 0.3), ('upperarm-scale-horiz', 0.3), ('lowerleg-scale-horiz', 0.5)]:
            target('%s-%s-incr' % (s, n), w)
    for n, w in [('stomach-tone', 1), ('pelvis-tone', 0.5), ('torso-muscle-dorsi', 0.25), ('torso-muscle-pectoral', 0.3), ('torso-vshape', 0.35), ('torso-scale-horiz', 0.45),
                 ('measure-shoulder-dist', 0.6)]:
        target(n + '-incr', w)
d = json.load(open(mh + '/default.mhskel'))
W = json.load(open(mh + '/default_weights.mhw'))['weights']
B, J = d['bones'], d['joints']
pos = lambda k: V[J[k]].mean(0)
KEEP = ['root', 'spine05', 'spine04', 'spine03', 'spine02', 'spine01', 'neck01', 'neck02', 'neck03', 'head']
for s in '.L', '.R':
    KEEP += [x + s for x in ['clavicle', 'shoulder01', 'upperarm01', 'upperarm02', 'lowerarm01', 'lowerarm02', 'wrist',
                             'pelvis', 'upperleg01', 'upperleg02', 'lowerleg01', 'lowerleg02', 'foot', 'toe1-1']]
    KEEP += ['finger%d-%d%s' % (f, i, s) for f in range(1, 6) for i in (1, 2, 3)]
def keep(b):
    if b.startswith('toe') and b not in KEEP: return 'toe1-1' + b[-2:]
    while b not in KEEP: b = B[b]['parent']
    return b
names = []
def walk(b):
    if b in KEEP: names.append(b)
    for c in B:
        if B[c]['parent'] == b: walk(c)
walk('root')
idx = {b: i for i, b in enumerate(names)}
def par(b):
    p = B[b]['parent']
    return -1 if p is None else idx[keep(p)]
parent = np.array([par(b) for b in names])
head = np.array([pos(B[b]['head']) for b in names]); tail = np.array([pos(B[b]['tail']) for b in names])
if KIZ:  # brought to the bull's own heights at the hip and the neck, so that the rest of the build fits; the page scales her down
    k_ = (6.86 - 1.28) / (head[idx['neck01']][1] - head[idx['root']][1])
    d_ = np.array([0, 1.28 - k_ * head[idx['root']][1], 0])
    V, head, tail = V * k_ + d_, head * k_ + d_, tail * k_ + d_
sw = np.zeros((len(V), len(names)))
for b, l in W.items():
    i = idx[keep(b)]
    for v, w in l: sw[v, i] += w
# the arms thicker and shorter than any target gives, as on the sheet: around and along their own bones
def st(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)
for s in '.L', '.R':
    A, Bp, Cp = (head[idx[n + s]].copy() for n in ('upperarm01', 'lowerarm01', 'wrist'))
    wu = sum(sw[:, idx[n + s]] for n in ('upperarm01', 'upperarm02'))
    wl = sum(sw[:, idx[n + s]] for n in ('lowerarm01', 'lowerarm02'))
    wsh = sw[:, idx['shoulder01' + s]]
    G1, G2 = (0.35, 0.5) if KIZ else (1, 1)
    for P, Q, w, prof in [(A, Bp, np.clip(wu + 0.6 * wsh, 0, 1), lambda t: 0.17 + 0.15 * np.exp(-((t - 0.45) / 0.38) ** 2)),
                          (Bp, Cp, wl, lambda t: 0.10 + 0.18 * np.exp(-((t - 0.22) / 0.34) ** 2) + 0.06 * st(0.5, 1, t))]:
        ab = Q - P
        t = ((V - P) @ ab) / (ab @ ab)
        perp = V - P - t[:, None] * ab
        V += perp * (prof(t) * w * (G1 if P is A else G2))[:, None]
    hand_w = sum(sw[:, idx[n]] for n in names if n.endswith(s) and (n.startswith('wrist') or n.startswith('finger')))
    c = Cp
    V += (V - c) * (0.10 * hand_w)[:, None]
    for n in names:
        if n.endswith(s) and n.startswith('finger'):
            head[idx[n]] += (head[idx[n]] - c) * 0.10
            tail[idx[n]] += (tail[idx[n]] - c) * 0.10
    # shorter: 9 % off each half, everything further out follows
    KS = 0.04 if KIZ else 0.09
    du, dl = (A - Bp) * KS, (Bp - Cp) * KS
    def move(X, wu_, wl_, wh_):
        tu = np.clip(((X - A) @ (Bp - A)) / ((Bp - A) @ (Bp - A)), 0, 1)
        tl = np.clip(((X - Bp) @ (Cp - Bp)) / ((Cp - Bp) @ (Cp - Bp)), 0, 1)
        return (wu_ * tu)[:, None] * du + wl_[:, None] * (du + tl[:, None] * dl) + wh_[:, None] * (du + dl)
    V += move(V, wu, wl, hand_w)
    one = lambda n: np.array([float(n.startswith('upperarm'))]), lambda n: np.array([float(n.startswith('lowerarm'))]), lambda n: np.array([float(n.startswith('wrist') or n.startswith('finger'))])
    for n in names:
        if n.endswith(s) and n.split('.')[0].rstrip('0123456789-') in ('upperarm', 'lowerarm', 'wrist', 'finger'):
            a = [f(n) for f in one]
            head[idx[n]] += move(head[idx[n]][None], *a)[0]
            tail[idx[n]] += move(tail[idx[n]][None], *a)[0]
# body faces without the face's inside; triangles
fb, ft = np.array(F['body']), np.array(FT['body'])
print('verts', len(V), 'body faces', fb.shape, 'bones', len(names))
np.savez(out, kiz=KIZ, V=V, T=T, fb=fb, ft=ft, names=names, parent=parent, head=head, tail=tail, sw=sw,
         tights=np.array(F['helper-tights']))
for n in ['root','spine05','spine01','neck01','head','clavicle.L','upperarm01.L','lowerarm01.L','wrist.L','upperleg01.L','lowerleg01.L','foot.L']:
    print(n, head[idx[n]].round(2), tail[idx[n]].round(2))
