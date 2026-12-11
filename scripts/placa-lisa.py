"""Deixa lisa a placa da foto do BMW (card de Lavagem): remove todo texto, marca e logotipo.

Altera SOMENTE o miolo escuro da placa. A moldura clara, as bordas e o restante da foto
ficam pixel a pixel idênticos ao original.

Como funciona:
  1. O miolo da placa (levemente inclinado) é descrito por uma borda superior e uma inferior,
     medidas coluna a coluna na foto original, com recuo de alguns pixels em relação à moldura.
  2. A iluminação natural da placa é reproduzida por uma superfície suave (ajuste quadrático)
     calculada a partir dos pixels escuros do miolo que não pertencem ao logotipo.
  3. Acrescenta-se uma granulação com a mesma intensidade medida na própria placa.
  4. Na parte de baixo, o miolo vai até 1 px antes da moldura (detectada coluna a coluna).

Uso: python3 scripts/placa-lisa.py <entrada> <saida.png>   (salve em PNG para não recomprimir)
"""
import sys

import numpy as np
from PIL import Image, ImageFilter

src, out = sys.argv[1], sys.argv[2]
img = np.asarray(Image.open(src).convert('RGB')).astype(np.float64)
H, W = img.shape[:2]

# Bordas do miolo escuro medidas na foto original (x, y)
TOP = [(0, 1020), (10, 1021), (50, 1024), (150, 1029), (215, 1032)]
BOTTOM = [(0, 1070), (6, 1076), (50, 1079), (150, 1088), (213, 1093)]
X_MAX = 216    # borda direita do miolo
INSET = 3      # recuo em relação à moldura, para não tocar nas bordas
LOGO = (50, 148, 1024, 1090)  # x0, x1, y0, y1 — logotipo + texto (excluído do ajuste)

xs = np.arange(W)
top = np.interp(xs, *zip(*TOP)) + INSET
bot = np.interp(xs, *zip(*BOTTOM)) - INSET
# Borda inferior detectada coluna a coluna: o miolo vai até 1 px antes da moldura clara,
# para incluir a linha de texto miúdo que fica rente à borda de baixo.
lum0 = img.mean(axis=2)
for x in range(0, X_MAX - INSET + 1):
    y0 = int(np.interp(x, *zip(*BOTTOM))) - 8
    for y in range(y0, y0 + 16):
        # moldura = 3 px seguidos claros (traços finos de letras não contam)
        if (lum0[y:y + 3, x] >= 70).all():
            bot[x] = y - 1
            break
yy, xx = np.mgrid[0:H, 0:W]
mask = (xx >= 0) & (xx <= X_MAX - INSET) & (yy >= top[None, :]) & (yy <= bot[None, :])
# Região segura (longe da moldura) usada para medir tom e granulação da placa
bot_safe = np.interp(xs, *zip(*BOTTOM)) - INSET - 2
safe = (xx >= 0) & (xx <= X_MAX - INSET - 2) & (yy >= top[None, :] + 2) & (yy <= bot_safe[None, :])

lx0, lx1, ly0, ly1 = LOGO
in_logo = (xx >= lx0) & (xx < lx1) & (yy >= ly0) & (yy < ly1)
lum = img.mean(axis=2)
sample = safe & ~in_logo & (lum < 60)  # só o fundo escuro, sem letras, reflexos ou moldura

# Superfície suave de iluminação: a + bx + cy + dx² + ey² + fxy
def design(x, y):
    x = (x - 108) / 108.0
    y = (y - 1056) / 36.0
    return np.c_[np.ones_like(x), x, y, x * x, y * y, x * y]

Xs, Ys = xx[sample].astype(float), yy[sample].astype(float)
Xm, Ym = xx[mask].astype(float), yy[mask].astype(float)
fill = np.zeros((mask.sum(), 3))
resid_std = []
for ch in range(3):
    coef, *_ = np.linalg.lstsq(design(Xs, Ys), img[..., ch][sample], rcond=None)
    fill[:, ch] = design(Xm, Ym) @ coef
    resid_std.append(np.std(img[..., ch][sample] - design(Xs, Ys) @ coef))

# Granulação com a mesma intensidade da placa (mesmo ruído nos 3 canais, como na foto)
rng = np.random.default_rng(16)
raw = rng.normal(128, 40, (H, W)).clip(0, 255).astype(np.uint8)
grain = np.asarray(Image.fromarray(raw).filter(ImageFilter.GaussianBlur(0.8))).astype(float) - 128
grain /= grain[mask].std() or 1
fill += grain[mask][:, None] * np.array(resid_std)[None, :] * 0.85

# O miolo refeito tem o mesmo tom do fundo da placa, então a junção não precisa de esfumado;
# fora da máscara nada é tocado.
outimg = img.copy()
outimg[mask] = fill
Image.fromarray(np.clip(np.rint(outimg), 0, 255).astype(np.uint8)).save(out)
print(f'placa lisa salva em {out} | granulação medida na placa: {np.round(resid_std, 2).tolist()}')
