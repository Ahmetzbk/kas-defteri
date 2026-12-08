# The mascot: MakeHuman body (body.npz) + a bull's head, shorts and shoes modelled here as distance fields.
# Writes one binary. python -I boga.py <body.npz> <out.bin>   (a body made with govde.py's kiz gives the girl)
import os, sys, json, numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kaslar import kaslar, pack
import fast_simplification
from PIL import Image
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter, map_coordinates

d = np.load(sys.argv[1])
out = sys.argv[2]
V, fb, sw, names, parent, head = d["V"], d["fb"], d["sw"], [str(n) for n in d["names"]], d["parent"], d["head"]
tail = d["tail"]
KIZ = bool(d["kiz"]) if "kiz" in d else False
HC, HK, DY = np.array([0, 7.8, 0.3]), 1.10 if KIZ else 1.25, 0.60  # the head: scaled about its base, sunk into the shoulders
TOF = np.array([0, 0, -0.10 if KIZ else 0.0])  # the tail is modelled for the bull and moved
TP = [(0, 1.5, -1.05), (0, 1.25, -1.62), (0, 0.55, -2.02), (0, -0.25, -2.14), (0, -1.0, -2.2), (0, -2.2, -2.55)]
hb = names.index("head")
ek = [("kas.L", HC + (np.array([0.5, 9.3, 1.2]) - HC) * HK - [0, DY, 0], "head"), ("kas.R", HC + (np.array([-0.5, 9.3, 1.2]) - HC) * HK - [0, DY, 0], "head")]
ek += [("kuyruk%d" % i, np.array(TP[i]) + TOF, "root" if i == 0 else "kuyruk%d" % (i - 1)) for i in range(5)]
SAC = [(0, 9.62, -0.98), (0, 9.50, -1.52), (0, 8.85, -1.92), (0, 8.1, -2.02)]  # the ponytail, in the head's design space
if KIZ:
    ek += [("sac%d" % i, HC + (np.array(SAC[i]) - HC) * HK - [0, DY, 0], "head" if i == 0 else "sac%d" % (i - 1)) for i in range(3)]
for n_, p_, pr in ek:
    parent = np.append(parent, names.index(pr))
    names.append(n_)
    head, tail = np.vstack([head, p_]), np.vstack([tail, p_ + [0, 0.1, 0]])
sw = np.hstack([sw, np.zeros((len(V), len(ek)))])
ix = {n: i for i, n in enumerate(names)}


def srgb(x):
    return np.array([int(x[i : i + 2], 16) / 255 for i in (1, 3, 5)])


def normals(P, T):
    n = np.zeros_like(P)
    f = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]])
    for k in range(3):
        np.add.at(n, T[:, k], f)
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


def mix(c, e, t):
    return c + (e - c) * t[:, None]


def st(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)


tris = np.vstack([fb[:, [0, 1, 2]], fb[:, [0, 2, 3]]])
N = normals(V, tris)
used = np.unique(fb)
kd = cKDTree(V[used])


def weights(P, k=6):
    dd, ii = kd.query(P, k=k)
    w = 1 / (dd + 1e-3) ** 2
    w /= w.sum(1, keepdims=True)
    return np.einsum("ij,ijk->ik", w, sw[used][ii])


_e = np.sort(np.vstack([tris[:, [0, 1]], tris[:, [1, 2]], tris[:, [2, 0]]]), 1)
KASW = kaslar(V, N, sw, names, head, np.unique(_e, axis=0))
KASLI = {"bas", "sort", "kemer", "sortic", "ust", "biye"}  # what lies close over the skin glows with the muscle under it


def kasw(P):
    dd, ii = kd.query(P, k=6)
    w = 1 / (dd + 0.02) ** 2
    w /= w.sum(1, keepdims=True)
    return np.einsum("ij,ijk->ik", w, KASW[used][ii])


parts = []
PK = []


def add(name, P, T, C, S, Nn=None, K=None):
    u = np.unique(T)
    m = -np.ones(len(P), int)
    m[u] = np.arange(len(u))
    P, T, C, S = P[u], m[T], C[u], S[u]
    Nn = normals(P, T) if Nn is None else Nn[u]
    if K is not None:
        K = K[u]
    elif name in KASLI:
        K = kasw(P) * (np.where(P[:, 1] < 7, 1, 0)[:, None] if name == "bas" else 1)
    else:
        K = np.zeros((len(P), 28))
    PK.append(pack(K))
    parts.append((name, P, T, C, S, Nn))
    print(name, len(P), len(T))


# ------------------------------------------------------------ distance field helpers
def grid(lo, hi, h):
    ax = [np.arange(a, b + h, h) for a, b in zip(lo, hi)]
    return np.stack(np.meshgrid(*ax, indexing="ij"), -1)


def rot(ax, deg):
    a = np.radians(deg)
    c, s = np.cos(a), np.sin(a)
    return np.array({"x": [[1, 0, 0], [0, c, -s], [0, s, c]], "y": [[c, 0, s], [0, 1, 0], [-s, 0, c]],
                     "z": [[c, -s, 0], [s, c, 0], [0, 0, 1]]}[ax])


def ell(G, c, r, R=np.eye(3)):
    q = (G - np.array(c)) @ R / np.array(r)
    k0 = np.linalg.norm(q, axis=-1)
    k1 = np.linalg.norm(q / np.array(r), axis=-1)
    return k0 * (k0 - 1) / np.maximum(k1, 1e-6)


def cap(G, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float)
    ab = b - a
    t = np.clip(((G - a) @ ab) / (ab @ ab), 0, 1)
    return np.linalg.norm(G - a - t[..., None] * ab, axis=-1) - (ra + (rb - ra) * t)


def U(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b * (1 - h) + a * h - k * h * (1 - h)


def Sub(a, b, k):
    return -U(-a, b, k)


def orient(P, T):
    v = np.einsum("ij,ij->i", P[T[:, 0]], np.cross(P[T[:, 1]], P[T[:, 2]])).sum()
    return T if v > 0 else T[:, ::-1]


# ------------------------------------------------------------ the head
lo, hi, h = np.array([-3.0, 5.2, -2.8 if KIZ else -2.0]), np.array([3.0, 11.2, 3.2]), 0.04
G = grid(lo, hi, h)
Q = G.copy()
Q[..., 0] = np.abs(Q[..., 0])


def sampler(F):
    return lambda P: map_coordinates(F, ((P - lo) / h).T, order=1, mode="nearest")


def sampler2(F, l_, h_):
    return lambda P: map_coordinates(F, ((P - l_) / h_).T, order=1, mode="nearest")


def simp(P, T, n):
    if len(T) <= n:
        return P, T
    P, T = fast_simplification.simplify(P.astype(np.float32), T.astype(np.int32), target_count=n, agg=3)
    return P.astype(float), np.asarray(T)


def build(F, smooth=0.9, n=10**9):
    P, T, _, _ = marching_cubes(gaussian_filter(F, smooth), 0, spacing=(h,) * 3)
    P = P + lo
    return simp(P, orient(P - P.mean(0), T), n)


neck = U(cap(G, (0, 6.55, -0.05), (0, 8.3, 0.35), 1.02, 0.93), cap(G, (0, 7.0, 0.3), (0, 8.2, 0.7), 0.6, 0.6), 0.3)
if KIZ:
    neck = U(cap(G, (0, 6.5, -0.12), (0, 8.4, 0.30), 0.62, 0.72), cap(G, (0, 7.5, 0.25), (0, 8.2, 0.6), 0.4, 0.5), 0.3)
skull = ell(G, (0, 8.95, 0.42), (1.06, 0.95, 1.00))
skull = U(skull, ell(Q, (0.5, 8.45, 0.75), (0.66, 0.66, 0.70)), 0.35)
bridge = cap(G, (0, 8.95, 0.95), (0, 8.40, 1.72), 0.60, 0.52)
muzzle = U(ell(G, (0, 8.26, 1.74), (0.80, 0.46, 0.56)), ell(G, (0, 8.02, 1.52), (0.66, 0.42, 0.58)), 0.25)
muzzle = U(muzzle, ell(G, (0, 8.46, 1.90), (0.56, 0.28, 0.42)), 0.2)
if KIZ:  # narrower and shorter
    bridge = cap(G, (0, 8.95, 0.90), (0, 8.42, 1.52), 0.52, 0.40)
    muzzle = U(ell(G, (0, 8.25, 1.56), (0.66, 0.40, 0.50)), ell(G, (0, 8.06, 1.40), (0.54, 0.36, 0.50)), 0.25)
    muzzle = U(muzzle, ell(G, (0, 8.44, 1.70), (0.46, 0.24, 0.38)), 0.2)
brow = cap(Q, (0.30, 9.32, 1.20), (0.80, 9.40, 0.94), 0.13, 0.11)
if KIZ:
    brow = cap(Q, (0.34, 9.36, 1.14), (0.80, 9.38, 0.90), 0.06, 0.05)
MZ, MW = (0.19, 0.80) if KIZ else (0.0, 1.0)  # the mouth and nose: how much further back, how wide
face = U(U(U(skull, bridge, 0.35), muzzle, 0.2), brow, 0.18)
f = U(face, neck, 0.45)
f = Sub(f, ell(Q, (0.51, 8.95, 1.42), (0.32, 0.36, 0.30)), 0.08)
nost = ell(Q, (0.23, 8.43, 2.00), (0.095, 0.075, 0.20), rot("z", 24)) if KIZ else ell(Q, (0.30, 8.46, 2.24), (0.14, 0.11, 0.24), rot("z", 24))
f = Sub(f, nost, 0.06)
mx = np.abs(G[..., 0]) / MW
my = 7.93 + 0.30 * np.clip(mx / 0.66, 0, 1.3) ** 2  # the smile
mouth = np.maximum(np.abs(G[..., 1] - my) - 0.018, np.maximum(1.4 - MZ - G[..., 2], mx - 0.66))
f = Sub(f, mouth, 0.05)
lip = my - (0 if KIZ else 0.085) * np.clip(1 - (G[..., 0] / MW / 0.46) ** 2, 0, 1)  # the mouth a little open
grin = np.maximum(np.maximum(G[..., 1] - my, lip - G[..., 1]), 1.5 - MZ - G[..., 2])
if not KIZ:
    f = Sub(f, grin + 0.005, 0.03)
corner = ell(Q, (0.67 * MW, 8.24, 1.72 - MZ), (0.05, 0.10, 0.2))
f = Sub(f, corner, 0.05)
f = Sub(f, np.maximum(np.maximum(mx - 0.014, np.abs(G[..., 1] - 8.10) - 0.14), 1.9 - MZ - G[..., 2]), 0.05)
Re = rot("z", -9) @ rot("y", 14)
ear = U(ell(Q, (1.50, 8.84, 0.18), (0.66, 0.36, 0.16), Re), cap(Q, (1.5, 8.84, 0.18), (2.16, 8.72, 0.02), 0.22, 0.07), 0.12)
earin = ell(Q, (1.56, 8.80, 0.36), (0.50, 0.21, 0.15), Re)
ear = Sub(ear, earin, 0.05)
f = U(f, U(ear, cap(Q, (0.8, 8.92, 0.2), (1.2, 8.9, 0.18), 0.22, 0.17), 0.1), 0.1)
if not KIZ:
    f = U(f, U(ell(Q, (0.98, 8.25, 0.62), (0.22, 0.30, 0.30)), ell(Q, (0.92, 8.0, 0.5), (0.2, 0.28, 0.3)), 0.1), 0.2)  # cheek fur
ftuft = ell(G, (0, 9.86, 0.28), (0.50, 0.28, 0.60))
for a, b, c, r_ in [((0.02, 10.0, 0.7), (0.06, 9.86, 1.22), (0.10, 9.42, 1.34), 0.25), ((-0.36, 9.9, 0.6), (-0.46, 9.78, 1.06), (-0.44, 9.46, 1.14), 0.21),
                    ((0.40, 9.9, 0.6), (0.50, 9.76, 1.04), (0.52, 9.48, 1.08), 0.20), ((-0.30, 10.1, 0.4), (-0.46, 10.2, 0.66), (-0.66, 10.02, 0.78), 0.17),
                    ((0.28, 10.1, 0.4), (0.44, 10.2, 0.62), (0.66, 10.04, 0.72), 0.17), ((0.0, 10.12, 0.3), (-0.16, 10.36, 0.62), (0.06, 10.42, 0.86), 0.18),
                    ((0.16, 10.08, 0.6), (0.26, 10.2, 0.96), (0.32, 9.98, 1.16), 0.17), ((-0.16, 10.08, 0.6), (-0.20, 10.18, 0.98), (-0.16, 9.94, 1.2), 0.17),
                    ((0, 9.95, -0.1), (0, 9.86, -0.42), (0, 9.40, -0.60), 0.26), ((0.32, 9.9, 0), (0.40, 9.82, -0.30), (0.46, 9.48, -0.46), 0.2),
                    ((-0.32, 9.9, 0), (-0.40, 9.82, -0.30), (-0.46, 9.48, -0.46), 0.2), ((0.45, 9.9, 0.2), (0.66, 9.98, 0.1), (0.78, 9.78, 0.0), 0.15),
                    ((-0.45, 9.9, 0.2), (-0.66, 9.98, 0.1), (-0.78, 9.78, 0.0), 0.15)]:
    ftuft = U(ftuft, U(cap(G, a, b, r_, r_ * 0.95), cap(G, b, c, r_ * 0.95, 0.03), 0.04), 0.035)
if KIZ:  # combed back to a ponytail, a fringe swept to one side
    ftuft = ell(G, (0, 9.12, 0.05), (1.08, 0.86, 0.92))
    cut_ = 9.10 + 0.62 * st(0.0, 0.75, G[..., 2]) - 0.34 * st(0.45, 1.0, np.abs(G[..., 0])) * st(0.2, 0.7, G[..., 2]) - 0.30 * st(0.2, -0.7, G[..., 2]) - G[..., 1]
    ftuft = -U(-ftuft, -cut_, 0.06)
    ftuft = ftuft + 0.014 * np.sin(np.arctan2(G[..., 0], np.maximum(G[..., 2] + 1.3, 0.05)) * 26)  # strands toward the tie
    for a, b, c, e_, r_ in [((-0.28, 9.86, 0.55), (0.10, 9.98, 1.08), (0.52, 9.72, 1.22), (0.90, 9.22, 1.02), 0.20), ((-0.30, 9.88, 0.5), (-0.10, 9.98, 1.05), (0.22, 9.82, 1.30), (0.56, 9.46, 1.26), 0.18),
                            ((-0.34, 9.86, 0.5), (-0.42, 9.94, 0.98), (-0.62, 9.76, 1.12), (-0.86, 9.30, 1.00), 0.17), ((-0.1, 9.96, 0.35), (0.34, 10.02, 0.78), (0.74, 9.82, 0.92), (1.02, 9.34, 0.82), 0.17)]:
        ftuft = U(ftuft, U(U(cap(G, a, b, r_ * 0.8, r_), cap(G, b, c, r_, r_ * 0.8), 0.06), cap(G, c, e_, r_ * 0.8, 0.02), 0.06), 0.05)
    at = U(cap(G, SAC[0], SAC[1], 0.20, 0.38), U(cap(G, SAC[1], SAC[2], 0.38, 0.40), cap(G, SAC[2], SAC[3], 0.40, 0.22), 0.1), 0.1)
    for x, z, q_ in [(0, -2.02, 1), (0.2, -1.9, 0.8), (-0.2, -1.94, 0.85), (0.05, -2.2, 0.75), (-0.06, -1.78, 0.6)]:
        at = U(at, cap(G, (x, 8.3, z), (x * 0.5, 8.0 - 0.75 * q_, z + 0.12), 0.22, 0.02), 0.06)
    at = at + 0.016 * np.sin(np.arctan2(G[..., 0], G[..., 2] + 1.7) * 9)
    u_, v_ = (G[..., 1] - 9.58) * 0.97 + (G[..., 2] + 1.12) * 0.22, (G[..., 2] + 1.12) * 0.97 - (G[..., 1] - 9.58) * 0.22
    tie = np.hypot(np.hypot(G[..., 0], u_) - 0.23, v_) - 0.11
horn = np.full(f.shape, 9.0)
ts = np.linspace(0, 1, 34)
pts = []
for t in ts:
    ang = np.radians(-12 + (104 if KIZ else 122) * t)
    pts.append((0.70 + 0.94 * np.sin(ang), 9.44 + 0.82 * (1 - np.cos(ang)), 0.34 + 0.14 * t))
rr = np.interp(ts, [0, 0.35, 0.7, 1], [0.34, 0.31, 0.20, 0.03]) * (0.66 if KIZ else 1)
if KIZ:
    pts = [tuple(np.array([0.70, 9.50, 0.34]) + (np.array(q_) - [0.70, 9.44, 0.34]) * [0.74, 0.86, 1]) for q_ in pts]
for i in range(33):
    horn = np.minimum(horn, cap(Q, pts[i], pts[i + 1], rr[i], rr[i + 1]))
f = U(f, ell(Q, (0.74, 9.42, 0.34), (0.2, 0.28, 0.3) if KIZ else (0.26, 0.34, 0.36)), 0.12)
BR = [((0.24, 9.21, 1.43), (0.46, 9.40, 1.36)), ((0.46, 9.40, 1.36), (0.88, 9.42, 1.06))]
kas = U(cap(Q, *BR[0], 0.085, 0.10), cap(Q, *BR[1], 0.10, 0.035), 0.06)
if KIZ:  # thin and arched
    kas = U(cap(Q, (0.30, 9.42, 1.28), (0.60, 9.56, 1.14), 0.05, 0.065), cap(Q, (0.60, 9.56, 1.14), (0.90, 9.53, 0.88), 0.065, 0.025), 0.05)

FUR, FURD, MUZ, PINK, DARK, IVORY, HORNT = map(
    srgb, ["#9a5227", "#4b2718", "#f2d2ae", "#dd9484", "#2a1712", "#f3e2c2", "#8a6f55"])
BLAZE = srgb("#c98450")
if KIZ:
    FUR, FURD, MUZ, PINK, BLAZE = map(srgb, ["#a9622f", "#57291a", "#f6dcbd", "#e39a8c", "#d89a64"])
yy = np.linspace(4, 12.5, 4000)
ys = yy - DY * st(6.7, 8.0, yy)


def tas(P):  # from the figure back to the head's own design space
    P = P.copy()
    P[..., 1] = np.interp(P[..., 1], ys, yy)
    w = st(6.9, 7.9, P[..., 1])[..., None]
    return P * (1 - w) + (HC + (P - HC) / HK) * w


def koy(P):  # a loose piece of the head put on the figure
    return HC + (P - HC) * HK - [0, DY, 0]


def bsdf(P):
    sh = P.shape[:-1]
    P = P.reshape(-1, 3)
    o = np.empty(len(P))
    for i in range(0, len(P), 400000):
        q = P[i : i + 400000]
        dd, ii = kd.query(q, k=5)
        w = 1 / (dd + 0.02) ** 2
        w /= w.sum(1, keepdims=True)
        o[i : i + 400000] = (np.einsum("ijk,ijk->ij", q[:, None] - V[used][ii], N[used][ii]) * w).sum(1)
    return o.reshape(sh)


BS = bsdf(G)
F2 = map_coordinates(f, np.moveaxis((tas(G) - lo) / h, -1, 0), order=1, mode="nearest")
an_ = np.arctan2(G[..., 0], G[..., 2] + 0.1)
low = np.clip((7.3 - G[..., 1]) / 0.8, 0, 1)
loc = 0.30 * (np.abs(np.sin(an_ * 5.5 + np.pi / 2)) - 0.55) + 0.06 * np.abs(np.sin(an_ * 12 + 0.7))  # pointed locks
zone = ell(G, (0, 6.80, -0.10), (1.20, 1.12, 1.18) if KIZ else (1.72, 1.34, 1.56)) + loc * low * (0.75 if KIZ else 1)
collar = -U(-(BS - 0.08 - 0.05 * np.abs(np.sin(an_ * 5.5 + np.pi / 2)) * low), -zone, 0.14)
F2 = U(F2, np.maximum(collar, -(BS + 0.5)), 0.28)
P2, T = build(F2, 0.9, 60000)
T = T[((sampler(BS)(P2)[T].max(1) > -0.04) | (P2[T][:, :, 1].min(1) > 7.0)) & (P2[T][:, :, 1].min(1) > 5.25)]
P = tas(P2)
C = np.tile(FUR, (len(P), 1))
qx = np.abs(P[:, 0])
C = mix(C, srgb("#7a3d20"), 0.75 * st(8.3, 7.4, P[:, 1]))
C = mix(C, srgb("#7d4023"), 0.5 * st(0.5, -0.3, P[:, 2]) * st(8, 9, P[:, 1]))
an2 = np.arctan2(P2[:, 0], P2[:, 2] + 0.1)
C = mix(C, FURD, 0.45 * st(0.75, 1.0, np.abs(np.cos(an2 * 5.5 + np.pi / 2))) * st(6.9, 6.2, P2[:, 1]))
C = mix(C, BLAZE, 0.85 * st(0.62, 0.22, qx) * st(8.5, 9.0, P[:, 1]) * st(0.9, 1.2, P[:, 2]))
C = mix(C, MUZ, st(0.12, 0.04, sampler(muzzle)(P)) * st(1.05 - MZ, 1.25 - MZ, P[:, 2]))
C = mix(C, PINK, 0.8 * st(1.0, 0.72, np.linalg.norm((P - [0, 8.48, 2.25 - MZ]) / [0.66 * MW, 0.30, 0.6], axis=1)))
C = mix(C, DARK, st(0.04, -0.03, sampler(nost)(P)))
C = mix(C, srgb("#7a3a30"), st(0.045, 0.0, sampler(mouth)(P)) * st(1.2 - MZ, 1.35 - MZ, P[:, 2]))
C = mix(C, srgb("#4a1512"), st(0.02, -0.01, sampler(grin)(P)) * (not KIZ))
C = mix(C, srgb("#fbf6ec"), (not KIZ) * st(0.02, -0.01, sampler(grin)(P)) * st(0.17, 0.14, np.abs(P[:, 0])) * st(0.07, 0.05, (7.93 + 0.30 * (qx / MW / 0.66) ** 2) - P[:, 1]))
C = mix(C, srgb("#e0877b"), st(0.05, 0.0, sampler(earin)(P)))
C = mix(C, srgb("#6b351c"), 0.6 * st(0.22, 0.05, np.linalg.norm(np.c_[qx, P[:, 1:]] - [0.50, 8.93, 1.3], axis=1) - 0.22))
if KIZ:  # a blush
    C = mix(C, srgb("#e08a72"), 0.5 * st(0.34, 0.1, np.linalg.norm((np.c_[qx, P[:, 1:]] - [0.80, 8.50, 1.12]) / [1, 0.7, 1], axis=1)))
neckw = weights(P2)
hw = np.zeros_like(neckw)
hw[:, ix["head"]] = 1
a = st(7.2, 8.1, P[:, 1])[:, None]
add("bas", P2, T, C, neckw * (1 - a) + hw * a)


def one(n, b):
    M = np.zeros((n, len(names)))
    M[:, ix[b]] = 1
    return M


P, T = build(kas, 0.6, 4000)
M = np.zeros((len(P), len(names)))
M[P[:, 0] > 0, ix["kas.L"]] = 1
M[P[:, 0] <= 0, ix["kas.R"]] = 1
add("kas", koy(P), T, np.tile(srgb("#3a1d12"), (len(P), 1)), M)
P, T = build(ftuft, 0.7, 14000)
C = mix(np.tile(FURD, (len(P), 1)), srgb("#6f3d25"), 0.6 * st(9.9, 10.35, P[:, 1]))
if KIZ:
    C = mix(np.tile(srgb("#5b2a18"), (len(P), 1)), srgb("#8a4a2a"), 0.55 * st(9.6, 10.2, P[:, 1]))
add("percem", koy(P), T, C, one(len(P), "head"))
if KIZ:
    P, T = build(at, 0.7, 9000)
    M = np.zeros((len(P), len(names)))
    b1 = st(9.75, 9.25, P[:, 1]) * st(-1.2, -1.5, P[:, 2])
    b2 = st(9.0, 8.5, P[:, 1])
    M[:, ix["sac0"]], M[:, ix["sac1"]], M[:, ix["sac2"]] = 1 - b1, b1 * (1 - b2), b1 * b2
    add("atkuyruk", koy(P), T, mix(np.tile(srgb("#5b2a18"), (len(P), 1)), srgb("#7d4226"), 0.6 * st(8.4, 7.4, P[:, 1])), M)
    P, T = build(tie, 0.5, 3000)
    add("toka", koy(P), T, np.tile(srgb("#c4292b"), (len(P), 1)), one(len(P), "sac0"))
P, T = build(horn, 0.5, 9000)
t = st(0.9, 1.6, np.abs(P[:, 0])) * st(9.85, 10.5, P[:, 1])
add("boynuz", koy(P), T, mix(np.tile(IVORY, (len(P), 1)), HORNT, t), one(len(P), "head"))

# ------------------------------------------------------------ the tail
lt, ht, hh = np.array([-0.9, -3.4, -3.4]), np.array([0.9, 2.1, -0.5]), 0.04
gt = grid(lt, ht, hh)
tl = np.full(gt.shape[:3], 9.0)
rt = [0.17, 0.16, 0.14, 0.12, 0.11] if KIZ else [0.20, 0.19, 0.17, 0.15, 0.13]
for i in range(4):
    tl = U(tl, cap(gt, TP[i], TP[i + 1], rt[i], rt[i + 1]), 0.14)
pus = cap(gt, (0, -0.9, -2.19), (0, -1.45, -2.3), 0.16, 0.40)
for x, z, q_ in [(0, -2.36, 1), (0.22, -2.3, 0.8), (-0.22, -2.3, 0.8), (0.1, -2.08, 0.75), (-0.1, -2.5, 0.85)]:
    pus = U(pus, U(cap(gt, (0, -1.0, -2.2), (x, -1.5, z), 0.12, 0.28), cap(gt, (x, -1.5, z), (x * 0.5, -1.6 - 0.95 * q_, z - 0.25), 0.28, 0.02), 0.05), 0.04)
al = U(tl, pus, 0.05)
P, T, _, _ = marching_cubes(gaussian_filter(al, 1.4), 0, spacing=(hh,) * 3)
P = P + lt
P, T = simp(P, orient(P - P.mean(0), T), 7000)
sp = lambda F: map_coordinates(F, ((P - lt) / hh).T, order=1, mode="nearest")
C = mix(np.tile(FUR, (len(P), 1)), FURD, st(0.02, -0.04, sp(pus) - 0.0))
nodes = np.array(TP)
best = np.argmin(np.linalg.norm(P[:, None] - nodes[None, :5], axis=2), 1)
S = np.zeros((len(P), len(names)))
for i, (p_, b_) in enumerate(zip(P, best)):  # along the chain, blended at the joints
    ts_ = []
    for q_ in range(5):
        ab = nodes[q_ + 1] - nodes[q_]
        t_ = np.clip((p_ - nodes[q_]) @ ab / (ab @ ab), 0, 1)
        ts_.append((np.linalg.norm(p_ - nodes[q_] - t_ * ab), q_, t_))
    _, q_, t_ = min(ts_)
    w = 0.5 * st(0.45, 0.0, t_)
    S[i, ix["kuyruk%d" % q_]] = 1 - (w if q_ else 0)
    if q_:
        S[i, ix["kuyruk%d" % (q_ - 1)]] = w
add("kuyruk", P + TOF, T, C, S)

# ------------------------------------------------------------ the body
arm = sw[:, [i for i, n in enumerate(names) if any(k in n for k in ("arm", "wrist", "finger"))]].sum(1)
y = V[:, 1]
gy = y[used].min()
TX, ft = d["T"], d["ft"]
tt = np.vstack([ft[:, [0, 1, 2]], ft[:, [0, 2, 3]]])
yb, kb = y[tris], arm[tris].max(1)
zb = V[:, 2][tris].min(1)
hide = (yb.min(1) > 6.7) | ((yb.max(1) > 6.9) & (zb > 0.75)) | ((yb.min(1) > -0.35) & (yb.max(1) < 1.7) & (kb < 0.05)) | (yb.max(1) < gy + 0.65)


ALT = 4.0  # the top's lower edge: a short crop, so the abs show (it was 3.30)


def ust(P, aw):
    """the sports top's cut: below 0 inside it"""
    ax3, y3 = np.abs(P[..., 0]), P[..., 1]
    onde = st(-0.2, 0.3, P[..., 2])
    yaka = np.interp(y3, [5.30, 5.50, 5.80, 6.05, 6.4], [-0.3, 0.45, 0.66, 0.90, 1.20]) * onde + np.interp(y3, [5.5, 5.70, 5.9, 6.05, 6.4], [-0.3, 0.45, 0.70, 0.90, 1.20]) * (1 - onde)  # the neck's half width
    kol = np.interp(y3, [4.4, 4.8, 5.5, 6.3], [3.0, 1.72, 1.58, 1.70])  # the arm holes
    return np.maximum(np.maximum(ALT - y3, yaka - ax3), np.maximum(ax3 - kol, (aw - 0.45) * 1.2))


if KIZ:  # no skin under the clothes
    hide |= (yb.min(1) > -1.45) & (yb.max(1) < 2.36) & (kb < 0.05)
    hide |= (ust(V, arm)[tris].max(1) < -0.18) & (yb.min(1) > 3.4)


def finer2(T, n):
    e = np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1)
    ue, inv = np.unique(e, axis=0, return_inverse=True)
    inv, m = inv.ravel(), len(T)
    a, b, c = inv[:m] + n, inv[m : 2 * m] + n, inv[2 * m :] + n
    return ue, np.vstack([np.c_[T[:, 0], a, c], np.c_[a, T[:, 1], b], np.c_[c, b, T[:, 2]], np.c_[a, b, c]])


def phong(P, T, X, Nn, al=0.8):
    """one level finer, the new points pulled to the ends' tangent planes"""
    ue, T2 = finer2(T, len(P))
    m = P[ue].mean(1)
    pr = [m - np.einsum("ij,ij->i", m - P[ue[:, q]], Nn[ue[:, q]])[:, None] * Nn[ue[:, q]] for q in (0, 1)]
    m = m * (1 - al) + al * (pr[0] + pr[1]) / 2
    nn = Nn[ue].sum(1)
    nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9)
    return np.vstack([P, m]), T2, [np.vstack([x, x[ue].mean(1)]) for x in X], np.vstack([Nn, nn])


keepT = tris[~hide]
Pf, Tf, (Sf, Kf), Nf = phong(V, keepT, [sw, KASW], N)
ue, TTf = finer2(tt[~hide], len(TX))
UVf = np.vstack([TX, TX[ue].mean(1)])
pair, inv = np.unique(np.c_[Tf.ravel(), TTf.ravel()], axis=0, return_inverse=True)
UVb = UVf[pair[:, 1]]
add("govde", Pf[pair[:, 0]], inv.ravel().reshape(-1, 3), np.ones((len(pair), 3)), Sf[pair[:, 0]], Nf[pair[:, 0]], Kf[pair[:, 0]])
UV = {"govde": UVb[np.unique(inv.ravel())]}

# the skin: painted in the model's own uv, with the muscles' soft lines (height for a bump, shade for the colour)
R = 2048
img = np.zeros((R, R, 7))
cov = np.zeros((R, R), bool)
for t_, u_ in zip(tris, tt):
    q = TX[u_] * [R, -R] + [0, R]
    x0, y0 = np.floor(q.min(0)).astype(int) - 1
    x1, y1 = np.ceil(q.max(0)).astype(int) + 2
    x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, R), min(y1, R)
    if x1 <= x0 or y1 <= y0:
        continue
    X, Y = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
    (ax, ay), (bx, by), (cx_, cy_) = q
    D = (by - cy_) * (ax - cx_) + (cx_ - bx) * (ay - cy_)
    if abs(D) < 1e-9:
        continue
    l0 = ((by - cy_) * (X - cx_) + (cx_ - bx) * (Y - cy_)) / D
    l1 = ((cy_ - ay) * (X - cx_) + (ax - cx_) * (Y - cy_)) / D
    l2 = 1 - l0 - l1
    m_ = (l0 > -0.35) & (l1 > -0.35) & (l2 > -0.35)
    inn = (l0 >= 0) & (l1 >= 0) & (l2 >= 0)
    m_ &= inn | ~cov[y0:y1, x0:x1]
    L = np.stack([l0, l1, l2], -1)[m_]
    img[y0:y1, x0:x1][m_] = np.c_[L @ V[t_], L @ N[t_], L @ arm[t_]]
    cov[y0:y1, x0:x1] |= m_
px, py, pz = img[..., 0], img[..., 1], img[..., 2]
nz, ar = img[..., 5], img[..., 6]
ax_ = np.abs(px)
tor = np.clip(1 - ar * 3, 0, 1)
fr, bk = st(0.05, 0.35, nz) * tor, st(-0.05, -0.35, nz) * tor


def g(x, w):
    return np.exp(-((x / w) ** 2))


def seg(x, y_, a, b, w):
    a, b = np.array(a), np.array(b)
    ab = b - a
    t = np.clip(((x - a[0]) * ab[0] + (y_ - a[1]) * ab[1]) / (ab @ ab), 0, 1)
    dd = np.hypot(x - a[0] - t * ab[0], y_ - a[1] - t * ab[1])
    return g(dd, w) * np.sin(np.pi * np.clip(t * 0.8 + 0.1, 0, 1))


def band(x, a, b, s_):
    return st(a - s_, a + s_, x) * st(b + s_, b - s_, x)


L = np.zeros((R, R))
L += 1.0 * g(px, 0.07) * band(py, 2.0, 4.25, 0.15) * fr
L += 0.8 * g(px, 0.06) * band(py, 4.75, 5.9, 0.25) * fr
for q in (3.86, 3.30, 2.74):
    L += 0.75 * g(py - q - 0.10 * (ax_ / 0.6) ** 2, 0.07) * st(0.64, 0.5, ax_) * fr
xs = np.interp(py, [1.6, 2.4, 3.2, 4.2], [0.42, 0.62, 0.74, 0.86])
L += 0.8 * g(ax_ - xs, 0.09) * band(py, 1.9, 4.1, 0.2) * fr
pec = 4.30 + 0.10 * ((ax_ - 0.9) / 0.8) ** 2 - 0.05
L += 0.9 * g(py - pec, 0.09) * band(ax_, 0.18, 1.75, 0.12) * fr
for q in (4.0, 3.6, 3.2):
    L += 0.55 * seg(ax_, py, (1.12, q - 0.12), (1.62, q + 0.22), 0.07) * st(-0.2, 0.1, nz) * tor
L += 0.6 * seg(ax_, py, (1.35, 2.75), (0.75, 1.9), 0.10) * fr
L += 1.0 * g(px, 0.10) * band(py, 2.0, 6.0, 0.2) * bk
L += 0.6 * seg(ax_, py, (0.62, 5.5), (1.2, 4.55), 0.10) * bk
L += 0.5 * seg(ax_, py, (0.5, 5.75), (1.75, 5.35), 0.09) * bk
L += 0.55 * seg(ax_, py, (1.65, 4.0), (0.42, 2.75), 0.11) * bk
L += 0.5 * g(ax_ - np.interp(py, [2, 3.4, 4.2], [0.5, 0.42, 0.36]), 0.08) * band(py, 2.0, 3.9, 0.3) * bk
L = np.clip(L, 0, 1.15)
if KIZ:  # softer lines
    L = L * np.where(np.abs(py - 4.3) < 0.75, 0.2, 0.5)
col = np.ones((R, R, 1)) * srgb("#d88c5c")
col = col + (srgb("#a9603c") - col) * (0.5 * L)[..., None]
nip = np.hypot(ax_ - 1.0, py - 4.56)
col = col + (srgb("#b9694a") - col) * (st(0.13, 0.08, nip) * (nz > 0.2) * (0 if KIZ else 0.75))[..., None]
col = col + (srgb("#c67c52") - col) * (0.5 * st(0.5, 0, np.abs(py - head[ix["lowerleg01.L"]][1] - 0.1)) * (nz > 0.3))[..., None]
col = col + (srgb("#b87148") - col) * (0.5 * st(0.28, 0.1, np.hypot(px, py - 2.55)) * (nz > 0.3) * 0)[..., None]
col = col + (srgb("#7a3d20") - col) * st(1.1, 0.8, np.linalg.norm((img[..., :3] - [0, 6.75, -0.1]) / ([1.05, 0.8, 0.9] if KIZ else [1.5, 0.9, 1.1]), axis=-1))[..., None] * tor[..., None]
sock = st(gy + 1.98, gy + 1.94, py)
col = col + (srgb("#eeeae8") * (1 - 0.06 * (np.sin(np.arctan2(pz, ax_ - 1.9) * 40) > 0.3))[..., None] - col) * sock[..., None]
hgt = np.clip(0.75 - 0.6 * gaussian_filter(L, 2), 0, 1) + 0.15 * sock
Image.fromarray((np.clip(col, 0, 1) * 255).astype(np.uint8)).save(out.replace(".bin", "-ten.webp"), quality=88)
Image.fromarray((np.clip(hgt, 0, 1) * 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS).save(out.replace(".bin", "-kabart.webp"), quality=85)

# ------------------------------------------------------------ shorts: the body pushed out, smoothed, cut level
WY, HY0 = (2.45, -1.55) if KIZ else (2.0, -2.25)
sel = (yb.max(1) < WY + 0.6) & (yb.min(1) > HY0 - 0.6) & (kb < 0.05)
T = tris[sel]
u = np.unique(T)
m = -np.ones(len(V), int)
m[u] = np.arange(len(u))
T = m[T]
P, S = V[u].copy(), sw[u].copy()
E = np.unique(np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0)


def smooth(X, n, lam=0.5):
    deg = np.bincount(E.ravel(), minlength=len(X))[:, None]
    for _ in range(n):
        s = np.zeros_like(X)
        np.add.at(s, E[:, 0], X[E[:, 1]])
        np.add.at(s, E[:, 1], X[E[:, 0]])
        X = X + lam * (s / deg - X)
    return X


P0 = P.copy()
P = smooth(P, 6 if KIZ else 14)
nn = smooth(normals(P, T), 10)
nn /= np.linalg.norm(nn, axis=1, keepdims=True)
need = np.einsum("ij,ij->i", P0 - P, nn)
need = np.maximum(need, smooth(need[:, None], 4)[:, 0])
P = P + nn * (np.maximum(need, 0)[:, None] + ((0.12 if KIZ else 0.09) + (0 if KIZ else 0.52) * st(1.5, -2.0, P[:, 1]) * (0.35 + 0.65 * st(-0.6, 0.5, nn[:, 0] * np.sign(P[:, 0]))) )[:, None])
P = smooth(P, 2)
S = smooth(S, 6)


def clip(P, T, S, Y, up):
    s = list((P[:, 1] - Y) * (1 if up else -1))
    P, S, o, cache = list(P), list(S), [], {}

    def cut(i, j):
        k = (min(i, j), max(i, j))
        if k not in cache:
            t = s[i] / (s[i] - s[j])
            P.append(P[i] + (P[j] - P[i]) * t)
            S.append(S[i] + (S[j] - S[i]) * t)
            cache[k] = len(P) - 1
        return cache[k]

    for t in T:
        poly = []
        for a_ in range(3):
            i, j = t[a_], t[(a_ + 1) % 3]
            if s[i] >= 0:
                poly.append(i)
            if (s[i] >= 0) != (s[j] >= 0):
                poly.append(cut(i, j))
        for q in range(1, len(poly) - 1):
            o.append([poly[0], poly[q], poly[q + 1]])
    return np.array(P), np.array(o), np.array(S)


def finer(P, T, S):
    e = np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1)
    ue, inv = np.unique(e, axis=0, return_inverse=True)
    inv = inv.ravel()
    n, k = len(T), len(P)
    a, b, c = inv[:n] + k, inv[n : 2 * n] + k, inv[2 * n :] + k
    T2 = np.vstack([np.c_[T[:, 0], a, c], np.c_[a, T[:, 1], b], np.c_[c, b, T[:, 2]], np.c_[a, b, c]])
    return np.vstack([P, P[ue].mean(1)]), T2, np.vstack([S, S[ue].mean(1)])


for _ in range(2):
    P, T, S = finer(P, T, S)
    E = np.unique(np.sort(np.vstack([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1), axis=0)
    P = smooth(P, 2, 0.4)
P, T, S = clip(P, T, S, HY0, True)
P, T, S = clip(P, T, S, WY, False)
n_ = normals(P, T)
C = np.tile(srgb("#20305a"), (len(P), 1))
if not KIZ:
    C = mix(C, srgb("#c4292b"), st(WY - 0.31, WY - 0.28, P[:, 1]))
C = mix(C, srgb("#18243c"), 0.8 * st(0.05, 0.02, np.abs(P[:, 2] - np.interp(P[:, 1], [HY0, WY], [0.18, -0.02]))) * (np.abs(P[:, 0]) > 1.25) * (P[:, 1] < WY - 0.3))
if KIZ:  # the waistband's edge cut clean
    for up_, c_ in ((True, "#c4292b"), (False, None)):
        Pk, Tk, Sk = clip(P, T, np.hstack([S, n_, C]), WY - 0.30, up_)
        n2 = Sk[:, -6:-3] / np.maximum(np.linalg.norm(Sk[:, -6:-3], axis=1, keepdims=True), 1e-9)
        add("kemer" if up_ else "sort", Pk, Tk, np.tile(srgb(c_), (len(Pk), 1)) if up_ else Sk[:, -3:], Sk[:, :-6], n2)
else:
    add("sort", P, T, C, S, n_)
SP, SN, SS = P, n_, S
P_, T0, n0, S0_ = P, T, n_, S


def logo(u, v):
    """the house mark in [-1, 1]: a bull's face with its horns"""
    x = np.abs(u)
    rr_ = np.hypot(x, v - 0.86)
    horn_ = (np.abs(rr_ - 0.80) < 0.20 * np.clip((1.02 - v) / 0.9, 0, 1)) & (v < 1.0) & (x > 0.18)
    face_ = (x < np.interp(v, [-1.0, -0.86, -0.55, 0.0, 0.22, 0.30], [0.0, 0.24, 0.25, 0.42, 0.44, 0.25])) & (v > -0.97) & (v < 0.3)
    ear_ = (((x - 0.60) / 0.24) ** 2 + ((v - 0.02 + 0.2 * (x - 0.6)) / 0.11) ** 2) < 1
    eye_ = (((x - 0.22) / 0.11) ** 2 + ((v + 0.10 - 0.5 * (x - 0.22)) / 0.06) ** 2) < 1
    nos_ = (((x - 0.11) / 0.055) ** 2 + ((v + 0.78) / 0.07) ** 2) < 1
    return (horn_ | face_ | ear_) & ~eye_ & ~nos_


def cikart(name, P0, Nn0, S0, c, ux, vx, r_, n=72, off=0.018):
    """the mark laid on a surface given by points: a fine square patch, only the mark's cells kept"""
    ux, vx = np.array(ux, float), np.array(vx, float)
    w_ = np.cross(ux, vx)
    sel_ = (Nn0 @ w_ > 0.1) & ((P0 - c) @ w_ > 0) & (np.linalg.norm(P0 - c, axis=1) < r_ * 3 + 0.3)
    pp = P0[sel_]
    k2 = cKDTree(np.c_[(pp - c) @ ux, (pp - c) @ vx])
    U_, V_ = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n), indexing="ij")
    dd, ii = k2.query(np.c_[U_.ravel(), V_.ravel()] * r_, k=8)
    w = 1 / (dd + r_ * 0.12) ** 2
    w /= w.sum(1, keepdims=True)
    dep = (((pp - c) @ w_)[ii] * w).sum(1)
    Pq = c + np.outer(U_.ravel() * r_, ux) + np.outer(V_.ravel() * r_, vx) + np.outer(dep + off, w_)
    Sq = np.einsum("ij,ijk->ik", w, S0[sel_][ii])
    i_ = np.arange(n * n).reshape(n, n)
    T_ = np.vstack([np.c_[i_[:-1, :-1].ravel(), i_[1:, :-1].ravel(), i_[1:, 1:].ravel()], np.c_[i_[:-1, :-1].ravel(), i_[1:, 1:].ravel(), i_[:-1, 1:].ravel()]])
    ctr = np.c_[U_.ravel(), V_.ravel()][T_].mean(1)
    add(name, Pq, T_[logo(ctr[:, 0], ctr[:, 1])], np.tile(srgb("#eef0ee"), (len(Pq), 1)), Sq)


if KIZ:
    cikart("logo1", SP, SN, SS, np.array([1.45, -0.95, 0.7]), (1, 0, 0), (0, 1, 0), 0.27)
else:
    cikart("logo1", SP, SN, SS, np.array([1.55, -1.45, 0.9]), (1, 0, 0), (0, 1, 0), 0.34)
if KIZ:  # the sports top: the body's own skin pushed out, its hollows filled, cut by the neck and the arms
    lu, hu, hs = np.array([-2.5, 3.0, -2.2]), np.array([2.5, 7.0, 2.4]), 0.045
    gu = grid(lu, hu, hs)
    Bu = bsdf(gu)
    qq = gu.reshape(-1, 3)
    aw = np.empty(len(qq))
    for i in range(0, len(qq), 400000):
        dd, ii = kd.query(qq[i : i + 400000], k=4)
        w = 1 / (dd + 1e-2) ** 2
        aw[i : i + 400000] = (arm[used][ii] * w).sum(1) / w.sum(1)
    aw = aw.reshape(gu.shape[:3])
    Bf = np.minimum(gaussian_filter(Bu, 8), Bu + 0.03)
    zn = gaussian_filter(ust(gu, aw), 1.6)
    ic = st(-0.12, -0.35, zn)  # well inside there is no skin to show through: smoother still
    Bf = Bf * (1 - ic) + (gaussian_filter(Bu, 9) - 0.05) * ic
    us = np.maximum(-U(-(Bf - 0.08), -zn, 0.05), -(Bf + 0.12))
    for ad, F_, n_, c_ in [("ust", us, 22000, "#20305a"), ("biye", np.maximum(us - 0.02, -(zn + 0.085)), 22000, "#c4292b")]:  # the piping a little proud of it
        P, T, _, _ = marching_cubes(gaussian_filter(F_, 0.8), 0, spacing=(hs,) * 3)
        P = P + lu
        P, T = simp(P, orient(P - P.mean(0), T), n_)
        T = T[sampler2(Bf, lu, hs)(P)[T].max(1) > -0.03]
        S = weights(P, 5)
        add(ad, P, T, np.tile(srgb(c_), (len(P), 1)), S)
        if ad == "ust":
            US = P, normals(P, T), S
    P, n_, S = US
    cikart("logo3", P, n_, S, np.array([0.0, 4.85, 0.8]), (1, 0, 0), (0, 1, 0), 0.27)

# ------------------------------------------------------------ the wristband, on the left
wa, wb = head[ix["lowerarm02.L"]], head[ix["wrist.L"]]
axis = (wb - wa) / np.linalg.norm(wb - wa)
mid_ = wb - axis * 0.42
lb, hbx, hg = mid_ - 1.0, mid_ + 1.0, 0.035
gb = grid(lb, hbx, hg)
BB = bsdf(gb)
tb = (gb - mid_) @ axis
bf = -U(-(BB - 0.10), -(np.abs(tb) - 0.30), 0.06)
bf = np.maximum(bf, -(BB + 0.06))
bf = np.maximum(bf, np.linalg.norm(gb - mid_ - tb[..., None] * axis, axis=-1) - 0.9)
P, T, _, _ = marching_cubes(gaussian_filter(bf, 0.8), 0, spacing=(hg,) * 3)
P = P + lb
P, T = simp(P, orient(P - P.mean(0), T), 5000)
S = weights(P, 3)
tq = (P - mid_) @ axis
C = mix(np.tile(srgb("#1f2c4a"), (len(P), 1)), srgb("#33466e"), st(0.04, 0.02, np.abs(np.abs(tq) - 0.22)))
add("bileklik", P, T, C, S)
out_ = np.cross(axis, np.cross(np.array([0.55, 0.75, -0.2]), axis))
out_ /= np.linalg.norm(out_)
nb = normals(P, T)
cikart("logo2", P, nb, S, mid_ + out_ * 0.0, np.cross(-axis, out_), -axis, 0.20, 56, 0.02)

Ti = T0[P_[T0][:, :, 1].min(1) < -1.2]
add("sortic", P_ - n0 * 0.03, Ti[:, ::-1], np.tile(srgb("#131d30"), (len(P_), 1)), S0_, -n0)

# ------------------------------------------------------------ shoes
RED, WHITE, NAVY = srgb("#c4292b"), srgb("#f1eeee"), srgb("#22345c")
for s, sg in ((".L", 1), (".R", -1)):
    an = head[ix["foot" + s]]
    body_i = np.zeros(len(V), bool)
    body_i[used] = True
    foot = V[(y < gy + 1.0) & (V[:, 0] * sg > 0) & body_i]
    z0, z1 = foot[:, 2].min(), foot[:, 2].max()
    fl = foot[foot[:, 1] < gy + 0.45]
    line = np.polyfit(fl[:, 2], fl[:, 0], 1)
    cx = lambda z: np.polyval(line, z)
    L2 = np.array([an[0] - 1.1, gy - 0.5, z0 - 0.5])
    H2 = np.array([an[0] + 1.1, gy + 1.6, z1 + 0.5])
    g2 = grid(L2, H2, 0.035)
    q = g2.copy()
    q[..., 0] -= cx(q[..., 2])
    ox = an[0] - cx(an[2])
    toe = ell(q, (0, gy + 0.30, z1 - 0.62), (0.50, 0.40, 0.72))
    heel = ell(q, (0, gy + 0.44, z0 + 0.34), (0.41, 0.56, 0.46))
    mid = cap(q, (0, gy + 0.36, z0 + 0.3), (0, gy + 0.34, z1 - 0.6), 0.42, 0.41)
    ank = cap(q, (ox * 0.6, gy + 0.55, an[2] - 0.03), (ox, gy + 1.02, an[2] - 0.05), 0.47, 0.46)
    inst = cap(q, (0, gy + 0.80, an[2] + 0.25), (0, gy + 0.45, z1 - 0.85), 0.37, 0.32)
    up = U(U(U(U(toe, heel, 0.25), mid, 0.2), ank, 0.25), inst, 0.25)
    up = np.maximum(up, q[..., 1] - gy - 1.12)
    up = np.maximum(up, gy - 0.03 - q[..., 1])
    sole = U(U(ell(q, (0, gy, z1 - 0.62), (0.54, 9, 0.78)), ell(q, (0, gy, z0 + 0.36), (0.45, 9, 0.54)), 0.3),
             np.maximum(np.abs(q[..., 0]) - 0.46, np.maximum(z0 + 0.3 - q[..., 2], q[..., 2] - z1 + 0.6)), 0.25)
    sole = np.maximum(sole, np.abs(q[..., 1] - gy - 0.06) - 0.15)
    tong = cap(q, (0, gy + 0.72, an[2] + 0.34), (ox * 0.5, gy + 1.16, an[2] + 0.30), 0.20, 0.17)
    up = U(up, tong, 0.06)
    up = Sub(up, np.abs(q[..., 2] - (z1 - 0.62) - 0.35 * (q[..., 1] - gy)) - 0.012 + 9 * (q[..., 1] < gy + 0.25), 0.03)
    P, T, _, _ = marching_cubes(gaussian_filter(U(up, sole, 0.04), 0.8), 0, spacing=(0.035,) * 3)
    P = P + L2
    P, T = simp(P, orient(P - P.mean(0), T), 15000)
    hy = P[:, 1] - gy
    C = np.tile(WHITE, (len(P), 1))
    xq = np.abs(P[:, 0] - cx(P[:, 2]))
    C = mix(C, NAVY, st(0.80, 0.84, hy) * st(an[2] + 0.42, an[2] + 0.38, P[:, 2]))
    C = mix(C, NAVY, st(0.34, 0.38, hy) * st(z0 + 0.36, z0 + 0.30, P[:, 2]))
    C = mix(C, srgb("#cfd0d2"), st(0.03, 0.01, np.abs(P[:, 2] - (z1 - 0.62) - 0.35 * hy)) * st(0.3, 0.34, hy))
    C = mix(C, srgb("#cfd0d2"), st(0.03, 0.01, np.abs(P[:, 2] - (z0 + 0.75) + 0.3 * hy)) * st(0.3, 0.34, hy) * st(0.8, 0.75, hy))
    lz = (P[:, 2] - (an[2] + 0.36)) / (z1 - 1.0 - (an[2] + 0.36))
    vamp = st(0.34, 0.30, xq) * (lz > 0) * (lz < 1) * st(0.5, 0.55, hy)
    C = mix(C, srgb("#39465f"), vamp * 0.85)
    C = mix(C, WHITE, vamp * (np.abs((lz * 4 + 0.6 * xq) % 1 - 0.5) < 0.27))
    C = mix(C, srgb("#c4292b"), st(0.22, 0.20, hy))
    C = mix(C, WHITE, st(0.04, 0.03, np.abs(hy - 0.27)))
    a = st(z1 - 1.15, z1 - 0.7, P[:, 2])
    S = np.zeros((len(P), len(names)))
    S[:, ix["foot" + s]] = 1 - a
    S[:, ix["toe1-1" + s]] = a
    add("ayak" + s, P, T, C, S)

# ------------------------------------------------------------ written out
MAT = {"bas": "kurk", "percem": "kurk", "kas": "kurk", "atkuyruk": "kurk", "kuyruk": "kurk", "boynuz": "boynuz", "govde": "ten"}
T, groups, o, base = [], [], 0, 0
for p in parts:
    T.append(p[2] + base)
    base += len(p[1])
    groups.append([p[0], MAT.get(p[0], "kumas"), o, int(p[2].size)])
    o += p[2].size
P, C, S, Nn = (np.vstack([p[k] for p in parts]) for k in (1, 3, 4, 5))
T = np.vstack(T)
uv = np.vstack([UV[p[0]] if p[0] in UV else np.zeros((len(p[1]), 2)) for p in parts])
bi = np.argsort(-S, 1)[:, :4]
bw = np.take_along_axis(S, bi, 1)
bw /= bw.sum(1, keepdims=True)
q = np.round(bw * 255).astype(int)
q[:, 0] += 255 - q.sum(1)
Sc = 11 / 32767
J = json.dumps({"kas": 1, "bones": names, "parent": parent.tolist(), "head": head.round(4).tolist(), "tail": tail.round(4).tolist(),
                "groups": groups, "nv": len(P), "nt": int(T.size), "olcek": Sc, "zemin": float(gy - 0.09),
                "goz": {"p": koy(np.array([0.51, 8.95, 1.19])).round(4).tolist(), "r": (0.35 if KIZ else 0.33) * HK, "kirpik": int(KIZ), "kapak": "#8a4f2c" if KIZ else "#74432a"}}).encode()
J += b" " * (-len(J) % 4)
pb = np.round(P / Sc).astype(np.int16).tobytes()
blob = np.array([len(J)], np.uint32).tobytes() + J + T.astype(np.uint32).tobytes() + pb + b"\0" * (-len(pb) % 4)
blob += np.c_[np.round(Nn * 127), np.zeros(len(P))].astype(np.int8).tobytes()
blob += np.c_[np.round(C * 255), np.full(len(P), 255)].astype(np.uint8).tobytes()
blob += bi.astype(np.uint8).tobytes() + q.astype(np.uint8).tobytes() + np.round(np.clip(uv, 0, 1) * 65535).astype(np.uint16).tobytes()
blob += np.vstack(PK).tobytes()
open(out, "wb").write(blob)
print(len(P), len(T), len(blob) // 1024, "KB")
