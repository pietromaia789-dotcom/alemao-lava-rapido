"""Remove o logotipo da placa da foto do BMW (lavagem) e deixa a placa lisa.
Altera somente o miolo da placa: as bordas e o restante da foto ficam intactos.
Uso: python3 scripts/placa-lisa.py <entrada> <saida>"""
import sys
import numpy as np
from PIL import Image, ImageFilter

src, out = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float64)

# Miolo escuro da placa (região de amostragem) e área do logotipo a reconstruir
PX0, PX1, PY0, PY1 = 8, 210, 1030, 1078      # interior seguro, longe das bordas
LX0, LX1, LY0, LY1 = 52, 146, 1026, 1086     # logotipo + texto, com margem

ys, xs = np.mgrid[PY0:PY1, PX0:PX1]
inside_logo = (xs >= LX0) & (xs < LX1) & (ys >= LY0) & (ys < LY1)
sample = ~inside_logo
# Plano de iluminação (a + b·x + c·y) ajustado aos pixels do miolo fora do logotipo
A = np.c_[np.ones(sample.sum()), xs[sample], ys[sample]]
rng = np.random.default_rng(7)
patch = im[LY0:LY1, LX0:LX1].copy()
gy, gx = np.mgrid[LY0:LY1, LX0:LX1]
for ch in range(3):
    vals = im[PY0:PY1, PX0:PX1, ch][sample]
    coef, *_ = np.linalg.lstsq(A, vals, rcond=None)
    resid_std = np.std(vals - A @ coef)
    fill = coef[0] + coef[1] * gx + coef[2] * gy
    if ch == 0:
        # granulação suave (desfocada), como a textura da foto original
        raw = rng.normal(128, 40, fill.shape).clip(0, 255).astype(np.uint8)
        noise = np.asarray(Image.fromarray(raw).filter(ImageFilter.GaussianBlur(1.3))).astype(np.float64) - 128
        noise /= noise.std() or 1
    patch[..., ch] = fill + noise * resid_std * 0.55

# Transição suave de 7 px nas bordas da área reconstruída
h, w = patch.shape[:2]
d = np.minimum.reduce([np.arange(h)[:, None] + 0 * np.arange(w)[None, :],
                       (h - 1 - np.arange(h))[:, None] + 0 * np.arange(w)[None, :],
                       np.arange(w)[None, :] + 0 * np.arange(h)[:, None],
                       (w - 1 - np.arange(w))[None, :] + 0 * np.arange(h)[:, None]])
alpha = np.clip(d / 7.0, 0, 1)[..., None]
im[LY0:LY1, LX0:LX1] = alpha * patch + (1 - alpha) * im[LY0:LY1, LX0:LX1]

Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)).save(out)  # use .png para não recomprimir
print('placa lisa salva em', out)
