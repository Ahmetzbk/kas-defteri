# Which muscle a point of the mascot's skin lies over: soft masks in the limbs' own frames (angle about the bone, place
# along it) and on the torso by height, side and facing. The ids are those of ../js/veri.js (KASLAR).
import numpy as np


def st(a, b, x):
    x = np.clip((x - a) / (b - a), 0, 1)
    return x * x * (3 - 2 * x)


def band(x, a, b, s):
    return st(a - s, a + s, x) * st(b + s, b - s, x)


def kaslar(V, N, sw, names, head, E):
    """(n, 28) weights; E: the mesh's edges, for a last smoothing"""
    ix = {n: i for i, n in enumerate(names)}
    g = V[:, 0] < 0
    P, Nn = V.copy(), N.copy()
    P[g, 0] *= -1
    Nn[g, 0] *= -1
    X, Y, Z = P.T
    nx, ny, nz = Nn.T
    H = lambda n: head[ix[n + ".L"]]
    W = lambda *k: sum(sw[:, i] for n, i in ix.items() if n[:-2] in k)
    fing = sum(sw[:, i] for n, i in ix.items() if n.startswith(("finger", "wrist")))
    wu, wsh, wl = W("upperarm01", "upperarm02"), W("shoulder01"), W("lowerarm01", "lowerarm02")
    ul, ll = W("upperleg01", "upperleg02"), W("lowerleg01", "lowerleg02")
    M = np.zeros((len(V), 28))

    def frame(A, B, f, l):
        a = (B - A) / np.linalg.norm(B - A)
        f = f - a * (f @ a)
        f = f / np.linalg.norm(f)
        s = l - a * (l @ a) - f * (l @ f)
        s = s / np.linalg.norm(s)
        t = ((P - A) @ a) / np.linalg.norm(B - A)
        return t, np.degrees(np.arctan2((P - A) @ s, (P - A) @ f))

    def ang(p, a, b, s=9):  # inside the arc a..b, degrees, a < b
        c, h = (a + b) / 2, (b - a) / 2
        d = np.abs((p - c + 180) % 360 - 180)
        return st(h + s, h - s, d)

    # the arm
    A, B, C = H("upperarm01"), H("lowerarm01"), H("wrist")
    t, p = frame(A, B, C - B, np.array([0.7, 0.7, 0.0]))
    up = st(0.35, 0.6, wu + 0.7 * wsh) * (1 - fing)
    cap_ = st(0.25, 0.5, wu + 0.8 * wsh) * st(0.52, 0.40, t) * st(-0.62, -0.40, t)
    tp = np.clip(t, 0, 0.5) / 0.5  # the deltoid narrows down to its end
    M[:, 3] = cap_ * ang(p, -8 + 40 * tp, 52, 10)
    M[:, 4] = cap_ * ang(p, 52, 122, 10)
    M[:, 5] = cap_ * ang(p, 122, 200 - 40 * tp, 10)
    delt = np.clip(M[:, 3] + M[:, 4] + M[:, 5], 0, 1)
    arm = st(0.5, 0.8, wu + 0.3 * wl) * (1 - delt)
    M[:, 6] = arm * ang(p, -62, 58) * band(t, 0.26, 0.93, 0.06)
    M[:, 7] = arm * np.maximum(ang(p, 58, 100), ang(p, -92, -62)) * band(t, 0.48, 0.95, 0.06)
    M[:, 9] = arm * ang(p, 100, 190) * band(t, 0.30, 0.90, 0.06)
    M[:, 8] = arm * ang(p, 190, 268) * band(t, 0.10, 0.88, 0.06)
    t, p = frame(B, C, A - B, np.array([0.7, 0.7, 0.0]))
    fa = st(0.5, 0.8, wl) * (1 - fing) * band(t, 0.04, 0.72, 0.08)
    M[:, 11] = fa * ang(p, 20, 200, 14)
    M[:, 10] = fa * ang(p, 200, 380, 14)

    # the torso
    to = np.clip(1 - 1.6 * wu - 1.2 * wl - fing, 0, 1) * (1 - delt) * np.clip(1 - ul - ll, 0, 1)
    tl = np.clip(1 - 1.6 * wu - 1.2 * wl - fing, 0, 1) * (1 - delt)
    fr, bk = st(-0.05, 0.3, nz), st(0.05, -0.25, nz)
    pec = to * fr * st(2.35, 2.0, X) * st(0.04, 0.16, X)
    low = 4.28 + 0.10 * ((X - 0.9) / 0.8) ** 2
    M[:, 2] = pec * st(low - 0.08, low + 0.10, Y) * st(5.28, 5.08, Y)
    M[:, 1] = pec * st(5.08, 5.28, Y) * st(6.05, 5.8, Y)
    M[:, 17] = to * fr * st(0.80, 0.64, X) * band(Y, 0.6, 4.22, 0.12)
    M[:, 18] = to * st(-0.35, 0.0, nz) * st(0.68, 0.84, X) * band(Y, 1.7, 3.35, 0.15)
    M[:, 19] = to * st(-0.35, -0.05, nz) * st(1.05, 1.25, X) * band(Y, 3.35, 4.25, 0.12)
    edge = np.interp(Y, [2.2, 3.0, 4.6, 5.2], [0.42, 0.60, 1.10, 1.30])  # the lat's inner edge
    M[:, 14] = tl * st(0.35, -0.10, nz) * st(edge - 0.14, edge + 0.06, X) * band(Y, 2.35, 5.15, 0.2)
    M[:, 16] = to * bk * st(0.66, 0.5, X) * band(Y, 1.5, 3.7, 0.2)
    M[:, 13] = to * bk * st(1.42, 1.22, X) * st(3.6, 3.9, Y) * st(5.75, 5.55, Y) * st(edge + 0.08, edge - 0.10, X)
    M[:, 15] = tl * bk * st(1.10, 1.28, X) * band(Y, 4.85, 5.55, 0.12)
    M[:, 12] = tl * st(0.35, 0.0, nz) * st(5.60, 5.80, Y) * st(2.0, 1.75, X)
    M[:, 14] *= 1 - 0.9 * M[:, 15]

    # the hip and the leg
    hip = np.clip(1 - ll - fing - wl - wu, 0, 1)
    A, B, C = H("upperleg01"), H("lowerleg01"), H("foot")
    t, p = frame(A, B, np.array([0, 0, 1.0]), np.array([1.0, 0, 0]))
    M[:, 20] = hip * st(0.10, -0.2, nz) * band(Y, -0.75, 1.45, 0.16) * st(0.04, 0.14, X)
    M[:, 21] = hip * st(0.45, 0.75, nx) * band(Y, 0.75, 1.95, 0.15) * st(0.5, 0.3, np.abs(nz))
    M[:, 20] *= 1 - M[:, 21]
    th = st(0.35, 0.65, ul + 0.4 * ll) * (1 - M[:, 20]) * (1 - M[:, 21])
    M[:, 22] = th * ang(p, -24, 24) * band(t, 0.10, 0.88, 0.05)
    M[:, 23] = th * np.maximum(ang(p, 24, 112) * band(t, 0.16, 0.95, 0.05), ang(p, -78, -24) * band(t, 0.45, 0.97, 0.06))
    M[:, 25] = th * ang(p, -138, -40) * band(t, 0.03, 0.62, 0.07) * (1 - M[:, 23])
    M[:, 24] = th * ang(p, 112, 222) * band(t, 0.20, 0.97, 0.06) * (1 - M[:, 25])
    t, p = frame(B, C, np.array([0, 0, 1.0]), np.array([1.0, 0, 0]))
    sh = st(0.4, 0.7, ll)
    M[:, 26] = sh * ang(p, 95, 265, 12) * band(t, 0.05, 0.52, 0.06)
    M[:, 27] = sh * ang(p, 80, 280, 12) * band(t, 0.50, 0.74, 0.06)
    deg = np.maximum(np.bincount(E.ravel(), minlength=len(V)), 1)[:, None]
    for _ in range(2):
        s = np.zeros_like(M)
        np.add.at(s, E[:, 0], M[E[:, 1]])
        np.add.at(s, E[:, 1], M[E[:, 0]])
        M = M * 0.5 + 0.5 * s / deg
    return M


def pack(M):
    """the two strongest per point: id, weight, id, weight"""
    i = np.argsort(-M, 1)[:, :2]
    w = np.round(np.clip(np.take_along_axis(M, i, 1), 0, 1) * 255).astype(int)
    i = np.where(w > 3, i, 0)
    w = np.where(w > 3, w, 0)
    return np.stack([i[:, 0], w[:, 0], i[:, 1], w[:, 1]], 1).astype(np.uint8)
