"""Biblioteca de láminas MentePre (cover, inner, cta, big, num, p, step, logo). Uso: from lib_laminas import *  (D = carpeta destino)."""
import pathlib
import sys
D=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else pathlib.Path('.')
SG="font-family: 'Space Grotesk', sans-serif"
def logo(fill,txtcolor,size):
    s=64 if size=='L' else 56; f=40 if size=='L' else 36
    extra='; letter-spacing: -0.02em' if size=='L' else ''
    wm='#FFFFFF' if fill=='#13315C' else '#0B2545'
    return f'''<div style="display: flex; align-items: center; gap: 16px">
      <svg width="{s}" height="{s}" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="{fill}"></rect><path d="M18 40 Q34 30 50 44 Q66 30 82 40 V76 Q66 66 50 78 Q34 66 18 76 Z" fill="#fff"></path><path d="M33 66 V47 L50 62 L67 47 V66" stroke="#0B2545" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></path><circle cx="50" cy="22" r="8" fill="#F5B700"></circle><path d="M50 8 V4 M36 14 L33 11 M64 14 L67 11" stroke="#F5B700" stroke-width="3" stroke-linecap="round"></path></svg>
      <div style="{SG}; font-weight: 700; font-size: {f}px{extra}; color: {wm}">Mente<span style="color: #F5B700">Pre</span></div>
    </div>'''
def cover(tag,title,sub):
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"></head><body style="margin:0"><div style="width: 1080px; height: 1350px; box-sizing: border-box; padding: 96px; background: #0B2545; font-family: Inter, sans-serif; color: #FFFFFF; display: flex; flex-direction: column; justify-content: space-between">
  <div style="display: flex; align-items: center; justify-content: space-between">
    {logo('#13315C','','L')}
    <div style="{SG}; font-size: 24px; letter-spacing: 0.14em; color: #F5B700">{tag}</div>
  </div>
  <div style="display: flex; flex-direction: column; gap: 40px">
    <div style="{SG}; font-weight: 700; font-size: 112px; line-height: 1; letter-spacing: -0.03em">{title}</div>
    <div style="font-size: 40px; line-height: 1.35; color: #C9D3E3">{sub}</div>
  </div>
  <div style="display: flex; align-items: center; justify-content: space-between; font-size: 26px; color: #C9D3E3">
    <div style="{SG}; letter-spacing: 0.14em; font-weight: 700; color: #F5B700">LAS REALES FIJAS</div>
    <div>Desliza →</div>
  </div>
</div></body></html>'''
def inner(right,body):
    return f'''<!doctype html><html lang="es"><head><meta charset="utf-8"></head><body style="margin:0"><div style="width: 1080px; height: 1350px; box-sizing: border-box; padding: 96px; background: #FBF8F1; font-family: Inter, sans-serif; color: #1A1F2B; display: flex; flex-direction: column; justify-content: space-between">
  <div style="display: flex; align-items: center; justify-content: space-between">
    {logo('#0B2545',"; color: #0B2545",'S')}
    <div style="{SG}; font-size: 28px; color: #4A5568">{right}</div>
  </div>
  <div style="display: flex; flex-direction: column; gap: 32px">
{body}
  </div>
  <div style="{SG}; font-size: 26px; letter-spacing: 0.14em; font-weight: 700; color: #0B2545">LAS REALES FIJAS</div>
</div></body></html>'''
def cta(t): return f'<div style="background: #0B2545; color: #FFFFFF; border-radius: 24px; padding: 40px; font-size: 32px; line-height: 1.4">{t}</div>'
G='<span style="color: #F5B700; font-weight: 600">'
def big(t,s=84,c='#0B2545'): return f'<div style="{SG}; font-weight: 700; font-size: {s}px; line-height: 1.02; letter-spacing: -0.02em; color: {c}">{t}</div>'
def num(n): return f'<div style="{SG}; font-weight: 700; font-size: 120px; line-height: 1; color: #F5B700">{n}</div>'
def p(t,s=40): return f'<div style="font-size: {s}px; line-height: 1.4">{t}</div>'
def step(n,h,t): return f'<div style="display: flex; gap: 28px; align-items: flex-start"><div style="{SG}; font-weight: 700; font-size: 64px; line-height: 1; color: #F5B700; width: 70px">{n}</div><div style="font-size: 34px; line-height: 1.4"><b>{h}</b> {t}</div></div>'

