"""Gera as imagens otimizadas do site a partir dos originais.
Uso: python3 scripts/process-images.py <pasta_originais> <pasta_unsplash>
Gera .jpg e .webp (largura total e versão -sm de 720px)."""
import sys, os
from PIL import Image, ImageEnhance, ImageFilter

SRC, UN = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')

def grade(im, contrast=1.07, color=1.05, sharpen=True):
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(color)
    if sharpen:
        im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    return im

def save(im, folder, name, maxw=1920, small=720):
    d = os.path.join(OUT, folder); os.makedirs(d, exist_ok=True)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(os.path.join(d, name + '.jpg'), quality=82, optimize=True, progressive=True)
    im.save(os.path.join(d, name + '.webp'), quality=80, method=6)
    if small:  # a versão -sm sempre existe (o site a referencia no srcset)
        sm = im.resize((small, round(im.height * small / im.width)), Image.LANCZOS) if im.width > small else im
        sm.save(os.path.join(d, name + '-sm.webp'), quality=78, method=6)
        sm.save(os.path.join(d, name + '-sm.jpg'), quality=80, optimize=True, progressive=True)
    print(folder, name, im.size)

def load(path):
    return Image.open(path).convert('RGB')

# --- Fotos reais (Google Maps do estabelecimento) ---
real = {
    'urus-preta':               ('6.webp',  (0, 0, 887, 502)),
    'bmw-x3-preta':             ('7.webp',  (30, 8, 1115, 618)),
    'ferrari-296-vermelha':     ('8.webp',  (20, 100, 1105, 705)),
    'porsche-911-azul':         ('9.webp',  (10, 0, 838, 524)),
    'porsche-boxster-preto':    ('10.webp', (0, 0, 830, 488)),
    'porsche-cayenne-vermelho': ('11.webp', (0, 0, 818, 536)),
    'mercedes-glb-azul':        ('12.webp', (30, 106, 1188, 790)),
    'ferrari-296-frente':       ('13.webp', (140, 60, 1090, 745)),
    'porsche-911-preto':        ('14.webp', (132, 30, 1085, 705)),
}
for name, (f, box) in real.items():
    im = load(os.path.join(SRC, f))
    if name == 'bmw-x3-preta':  # privacidade: desfoca a placa
        plate = (55, 440, 140, 570)
        im.paste(im.crop(plate).filter(ImageFilter.GaussianBlur(9)), plate[:2])
    save(grade(im.crop(box), 1.08, 1.06), 'gallery', name, maxw=1400)

# --- Ilustrativas ---
save(grade(load(os.path.join(SRC, '3.webp')), 1.04, 1.02, False), 'hero', 'hero-car-wash', small=1080)
i1 = load(os.path.join(SRC, '1.webp'))
save(grade(i1.crop((230, 330, 870, 810)), 1.03, 1.0, False), 'services', 'higienizacao')

# --- Fotos enviadas pelo cliente para os cards de Lavagem, Limpeza interna e Polimento ---
import subprocess, tempfile
# Lavagem: BMW com espuma (16.webp). Placa com logotipo trocada por placa lisa (scripts/placa-lisa.py).
with tempfile.TemporaryDirectory() as tmp:
    master = os.path.join(tmp, 'bmw-placa-lisa.png')
    subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'placa-lisa.py'), os.path.join(SRC, '16.webp'), master], check=True)
    save(load(master).crop((0, 300, 1125, 1800)), 'services', 'lavagem-espuma-bmw-estudio', maxw=1400)
# Limpeza interna (17.webp): recorte remove a moldura e os botões da captura de tela do Google Imagens
save(load(os.path.join(SRC, '17.webp')).crop((0, 6, 1090, 668)), 'services', 'limpeza-interna-bancos-pincel', maxw=1400)
# Polimento (15.webp): politriz em carro azul-escuro
save(load(os.path.join(SRC, '15.webp')), 'services', 'polimento-politriz-carro-azul', maxw=1400)

# --- Alternativas seguras (Unsplash), prontas para troca se o cliente não comprovar a origem ---
save(load(os.path.join(UN, '1626668893632-6f3a4466d22f.jpg')), 'alternativas', 'hero-alternativa-estudio', small=1080)
save(load(os.path.join(UN, '1617814076367-b759c7d7e738.jpg')), 'alternativas', 'cristalizacao-alternativa', maxw=1400)
save(load(os.path.join(UN, '1626668893632-6f3a4466d22f.jpg')), 'services', 'cristalizacao', maxw=1400)
save(load(os.path.join(UN, '1607860108855-64acf2078ed9.jpg')), 'services', 'estetica-automotiva', maxw=1400)

# --- Logo original (referência) ---
os.makedirs(os.path.join(OUT, 'logo'), exist_ok=True)
Image.open(os.path.join(SRC, '5.png')).save(os.path.join(OUT, 'logo', 'logo-alemao-original.png'))
