#!/usr/bin/env python3
"""Gera assets/print.png (820x460) e assets/demo.gif com PIL, desenhando a
UI-objeto do agente com os dados fictícios da demo. Determinístico."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 820, 460
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
MONO_B = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
def F(tam, tipo="sans"):
    cam = {"sans": SANS, "sansb": SANS_B, "serif": SERIF, "serifb": SERIF_B, "mono": MONO, "monob": MONO_B}[tipo]
    try:
        return ImageFont.truetype(cam, tam)
    except OSError:
        return ImageFont.load_default()
def txt(d, xy, s, tam=16, cor=(30,30,30), tipo="sans", anchor="la"):
    d.text(xy, s, font=F(tam, tipo), fill=cor, anchor=anchor)

def cena(t):
    img = Image.new("RGB", (W, H), (168, 200, 224)); d = ImageDraw.Draw(img)
    d.rectangle([0, 385, W, H], fill=(122, 154, 90))
    d.ellipse([688, 26, 756, 94], fill=(250, 214, 90))
    for cx in (120, 330):
        d.ellipse([cx, 34, cx + 110, 70], fill=(240, 246, 250))
        d.ellipse([cx + 40, 22, cx + 140, 66], fill=(240, 246, 250))
    # postes + painel
    d.rectangle([215, 330, 245, 448], fill=(90, 70, 50))
    d.rectangle([575, 330, 605, 448], fill=(90, 70, 50))
    d.rounded_rectangle([60, 70, 760, 345], 4, fill=(253, 246, 227), outline=(74,74,74), width=10)
    txt(d, (92, 96), "ARA 578", 40, (192, 57, 43), "sansb")
    txt(d, (92, 146), "Publicidade & Marketing — campanhas no ar", 17, (38,48,58), "sansb")
    pecas = [("Panetone artesanal", "busca · CTR 4,00% · CPA R$ 5,00"),
             ("Encomendas de Natal", "social · CTR 2,00% · CPA R$ 7,50"),
             ("Outdoor da avenida", "mídia exterior · 300 mil impressões"),
             ("Retargeting do site", "display · CTR 3,00% · CPA R$ 5,11")]
    n = max(1, int(t * 4.99))
    for i, (nome, det) in enumerate(pecas[:n]):
        x = 92 + (i % 2) * 335; y = 186 + (i // 2) * 68
        d.rounded_rectangle([x, y, x + 315, y + 60], 3, fill=(255,255,255), outline=(216,207,174), width=2)
        d.ellipse([x + 148, y - 8, x + 164, y + 8], fill=(192,57,43))
        txt(d, (x + 14, y + 10), nome, 15, (38,48,58), "sansb")
        txt(d, (x + 14, y + 34), det, 13, (90,106,118), "sans")
    if t > 0.8:
        txt(d, (410, 322), "investido R$ 5.050,00 · receita R$ 16.856,00 · ROAS 3,34x", 15, (30,122,70), "sansb", "ma")
    return img

def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    cena(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [cena(i / 15) for i in range(16)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=140, loop=0)
    print("assets/print.png e assets/demo.gif gerados")
if __name__ == "__main__":
    main()
