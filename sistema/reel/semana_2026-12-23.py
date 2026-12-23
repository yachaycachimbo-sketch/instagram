"""Genera reel.html y tiempos.json de los reels del 23 al 27/12 a partir de los tiempos de la voz."""
import json, pathlib

RAIZ = pathlib.Path(__file__).resolve().parents[2]
Y = '#F5B700'
base = (RAIZ / 'reels/2026-12-23/reel.html').read_text()
CABECERA = base[base.index('<!-- cabecera fija -->'):base.index('<!-- 1 gancho -->')]
ESTILO = base[:base.index('<!-- cabecera fija -->')]

JS = """<script>
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);
let T=null,TOTAL=1;
window.setup=(t,total)=>{T=t;TOTAL=total};
window.frame=(t)=>{
 document.getElementById('prog').style.width=(100*t/TOTAL)+'%';
 document.querySelectorAll('.sc').forEach((s,i)=>{const a=T[i],b=T[i+1];
  const v=Math.min(i?ease((t-a)/.3):1, i<T.length-2?ease((b-t)/.3):1);
  s.style.opacity=t>=a&&t<b?v:0;s.style.transform=`scale(${1+0.025*Math.max(0,Math.min(1,(t-a)/(b-a)))})`});
 document.querySelectorAll('[data-at]').forEach(e=>{const x=ease((t-e.dataset.at)/.3),out=e.dataset.to?(t<e.dataset.to?1:0):1;
  e.style.opacity=x*out;e.style.transform=`translateY(${(1-x)*36}px)`});
};
</script>"""

def el(html, at=None, estilo='', clase='', to=None):
    a = (f' data-at="{at}"' if at is not None else '') + (f' data-to="{to}"' if to else '')
    return f'<div class="{clase}" style="{estilo}"{a}>{html}</div>'

def y(s): return f'<span style="color:{Y}">{s}</span>'
def titulo(s, px=100, at=None, mt=0): return el(s, at, f'font-size:{px}px;line-height:1.08;margin-top:{mt}px', 'sg')
def rotulo(s, at=None): return el(s, at, f'font-size:38px;letter-spacing:.14em;color:{Y};font-weight:500', 'sg')
def nota(s, at=None, mt=44, px=46): return el(s, at, f'font-size:{px}px;line-height:1.35;color:#C9D3E3;margin-top:{mt}px')
def caja(s, at, mt=28, px=54, fondo='#13315C'):
    return el(s, at, f'width:100%;background:{fondo};border-radius:28px;padding:30px 36px;font-size:{px}px;line-height:1.25;margin-top:{mt}px', 'sg')

def pregunta(rot, texto, opciones, px=58):
    o = ''.join(el(f'<b>{l})</b> {v}', at, '', 'opt') for l, v, at in opciones)
    return (rotulo(rot) + el(texto, None, f'font-size:{px}px;line-height:1.22;margin-top:30px', 'sg')
            + el(o, None, 'width:100%;margin-top:60px;display:flex;flex-direction:column;gap:18px;text-align:left'))

def pausa(a, b, c, fin):
    n = ''.join(el(str(k), at, 'position:absolute;left:0;right:0', 'sg', to) for k, at, to in ((3, a, b), (2, b, c), (1, c, fin)))
    return titulo('Pausa y piénsalo', 96) + el(n, None, f'position:relative;width:100%;height:360px;font-size:340px;color:{Y};line-height:1;margin-top:40px')

def fija(frase, extra=''):
    return (rotulo('LA FIJA') + titulo(frase, 90, mt=30) + extra + nota('Síguenos en', mt=100, px=44)
            + titulo('@mentepre.pe', 88, mt=10) + el('LAS REALES FIJAS', None, f'font-size:34px;letter-spacing:.2em;color:{Y};margin-top:30px', 'sg'))

def reel(nombre, curso, total, escenas):
    """escenas: lista de (inicio, html)."""
    d = RAIZ / 'reels' / nombre
    d.mkdir(parents=True, exist_ok=True)
    cab = CABECERA.replace('ÁLGEBRA · VALOR ABSOLUTO', curso)
    cuerpo = ''.join(f'<div class="sc center" style="padding:150px 80px 0">{h}</div>\n' for _, h in escenas)
    (d / 'reel.html').write_text(ESTILO + cab + cuerpo + JS + '\n</body></html>\n')
    (d / 'tiempos.json').write_text(json.dumps({'T': [a for a, _ in escenas] + [total], 'total': total}))

# 23/12 · panetones (David)
reel('2026-12-23-panetones', 'ARITMÉTICA · REGLA DE TRES', 48.3, [
    (0, titulo(f'Más cocineros, ¿más tiempo o {y("menos tiempo?")}', 112) + nota('Pregunta tipo admisión')),
    (3.4, pregunta('PREGUNTA', f'6 panaderos preparan un pedido de panetones en {y("4 horas")}. Si trabajan {y("8 panaderos")} al mismo ritmo, ¿en cuántas horas terminan?',
          [('A', '2 h', 13.4), ('B', '2,5 h', 14.92), ('C', '3 h', 16.68), ('D', '5 h', 18.12), ('E', '6 h', 19.64)], 54)),
    (20.9, pausa(22.64, 23.84, 24.6, 25.2)),
    (25.2, rotulo('LA CLAVE') + titulo(f'Más trabajadores,<br>{y("menos tiempo")}', 100, mt=30) + nota('Relación inversa:<br>el producto no cambia', 28.3)),
    (31.65, caja('6 panaderos × 4 h = ' + y('24'), 31.8, px=60) + caja('24 ÷ 8 panaderos = ' + y('3 h'), 34.8, px=60)),
    (37.7, titulo(f'Terminan en {y("3 horas")}', 110) + caja('Respuesta: C) 3 h', 38.0, 70, 80, '#1F7A52')),
    (40.15, fija(f'Si una sube y la otra baja: {y("multiplica y luego divide")}.')),
])

# 24/12 · Navidad (Katherine)
reel('2026-12-24-navidad', 'PARA TI · NAVIDAD', 43.8, [
    (0, titulo(f'Si aún no ingresaste, {y("esto es para ti")}', 110) + el('🎄', None, 'font-size:120px;margin-top:60px')),
    (4.6, titulo('«¿Y, ya ingresaste?»', 92, 6.8) + nota('Y duele responder que todavía no.', 8.4, 60)),
    (10.7, titulo('Todavía no', 130, 10.9) + titulo(y('≠ nunca'), 150, 12.1, 30) + nota('Sigues en camino.', 13.5, 80, 60)),
    (15.65, titulo('Un examen mide un día.', 84) + caja('No mide las madrugadas', 17.6, 60) + caja('ni los cuadernos llenos', 19.0) + caja('ni las veces que volviste a empezar', 20.4)),
    (22.3, titulo(f'Hoy cierra el libro {y("sin culpa")}', 92) + caja('Abraza a los tuyos 🤗', 24.6, 60) + caja('Come rico y descansa 🍽️', 26.0) + caja('Descansar también es prepararte', 28.0)),
    (30.28, titulo('Mañana, o pasado, retomas.', 78) + caja('Con un tema', 32.9, 50) + caja('Con una pregunta', 33.8) + caja('Con un paso', 34.95) + nota(f'Tu nombre en esa lista {y("todavía se puede escribir")}.', 36.1, 56, 52)),
    (39.15, titulo(f'Feliz Navidad,<br>{y("futuro cachimbo")}', 112) + nota('De parte de MentePre', mt=60) + titulo('@mentepre.pe', 72, mt=30)),
])

# 25/12 · abrazos (David)
reel('2026-12-25-abrazos', 'LÓGICO-MATEMÁTICA · CONTEO', 42.3, [
    (0, titulo(f'10 personas y todas se abrazan {y("una sola vez")}', 108) + el('🎄', None, 'font-size:120px;margin-top:60px')),
    (5.05, pregunta('PREGUNTA', f'¿Cuántos {y("abrazos")} hubo?',
          [('A', '20', 6.64), ('B', '25', 8.12), ('C', '40', 9.72), ('D', '45', 11.16), ('E', '90', 12.76)], 80)),
    (14.05, pausa(15.56, 16.72, 17.44, 18.1)),
    (18.1, rotulo('LA CLAVE') + titulo(f'Un abrazo es de dos:<br>{y("no lo cuentes dos veces")}', 92, mt=30)),
    (22.25, caja('Cada persona abraza a otras ' + y('9'), 22.3) + caja('10 × 9 = ' + y('90'), 24.7, px=72) + caja('Ana–Luis = Luis–Ana', 26.7) + caja('90 ÷ 2 = ' + y('45'), 30.7, px=72)),
    (32.95, titulo(f'Fueron {y("45")} abrazos', 110) + caja('Respuesta: D) 45', 33.2, 70, 80, '#1F7A52')),
    (34.45, fija(f'Personas × (personas − 1) {y("÷ 2")}', nota('¡Feliz Navidad! 🎄', 38.8, 40, 56))),
])

# 26/12 · horario (Katherine)
reel('2026-12-26-horario', 'MÉTODO · HORARIO', 39.2, [
    (0, titulo(f'¿Tu horario dura {y("tres días?")}', 120)),
    (3.5, titulo(f'Seguro lo llenaste {y("demasiado")}.', 100) + nota('Hazlo así 👇', 5.6, 60, 60)),
    (6.6, rotulo('PASO 1') + titulo('Anota tus horas fijas', 90, mt=30) + caja('📚 Clases', 9.25, 60) + caja('💼 Trabajo', 9.9) + caja('🍽️ Comidas', 10.6) + caja('😴 Sueño', 11.25)),
    (12.1, rotulo('PASO 2') + titulo('Bloques cortos', 100, mt=30) + caja(y('50 min') + ' de estudio', 15.0, 60, 72) + caja(y('10 min') + ' de descanso', 16.3, px=72)),
    (17.55, rotulo('PASO 3') + titulo(f'El curso que más te cuesta, en tu hora de {y("más energía")}', 88, mt=30)),
    (21.75, rotulo('PASO 4') + titulo(f'Deja un {y("bloque libre")} a la semana', 92, mt=30) + nota('para recuperar lo que no alcanzaste', 24.0, 50, 52)),
    (26.1, titulo('Al final de cada bloque,', 76) + titulo(f'resuelve preguntas {y("sin mirar tus apuntes")}', 92, 27.6, 30) + nota('Un horario que sí cumples vale más que uno perfecto.', 30.25, 70, 50)),
    (33.45, fija(f'Planifica menos y {y("cumple más")}.')),
])

# 27/12 · fotosíntesis (David)
reel('2026-12-27-fotosintesis', 'BIOLOGÍA · FOTOSÍNTESIS', 45.0, [
    (0, titulo(f'Las plantas liberan oxígeno, pero {y("¿de dónde sale?")}', 104) + nota('Casi todos marcan la alternativa equivocada', 3.6, 60)),
    (6.1, pregunta('PREGUNTA', 'En la fotosíntesis de las plantas, el oxígeno que se libera proviene de:',
          [('A', 'la glucosa', 10.4), ('B', 'el dióxido de carbono', 12.0), ('C', 'el nitrógeno', 14.08), ('D', 'los minerales del suelo', 15.68), ('E', 'el agua', 17.76)], 56)),
    (19.1, pausa(20.6, 21.76, 22.52, 23.05)),
    (23.05, rotulo('LA CLAVE') + titulo(f'Fase luminosa:<br>{y("fotólisis")} del agua', 92, mt=30) + nota('La luz rompe la molécula de agua', 25.1, 50, 50)),
    (29.15, caja('H₂O', 29.3, px=90) + caja('electrones + protones', 29.9) + caja(y('O₂') + ' que respiras', 31.4) + nota('El CO₂ se usa después, para formar azúcares.', 32.85, 50, 50)),
    (36.45, titulo(f'Sale del {y("agua")} 💧', 110) + caja('Respuesta: E) el agua', 36.7, 70, 74, '#1F7A52')),
    (38.65, fija(f'Agua que se rompe, {y("oxígeno que se libera")}.')),
])
