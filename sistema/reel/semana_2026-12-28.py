"""Reels del 28/12 al 3/1: reel.html y tiempos.json a partir de los tiempos de la voz."""
import pathlib

__file__ = str(pathlib.Path(__file__).resolve())
# Reutiliza las funciones de escena de la semana anterior (todo lo que está antes de sus reels).
exec((pathlib.Path(__file__).parent / 'semana_2026-12-23.py').read_text().split('# 23/12')[0])

V = '#1F7A52'

# 28/12 · descuentos (Katherine)
reel('2026-12-28-descuentos', 'ARITMÉTICA · PORCENTAJES', 48.6, [
    (0, titulo(f'¿20 % + 10 % = {y("30 %")} de descuento?', 112) + nota('¡Cuidado!', 3.44, 70, 90)),
    (4.4, pregunta('PREGUNTA', f'Una casaca cuesta {y("S/ 200")}. Le bajan 20 % y, sobre ese precio, 10 % más. ¿Cuánto pagas?',
          [('A', 'S/ 140', 12.88), ('B', 'S/ 144', 14.76), ('C', 'S/ 150', 16.84), ('D', 'S/ 156', 18.72), ('E', 'S/ 160', 20.96)], 58)),
    (22.8, pausa(24.48, 25.6, 26.32, 27.08)),
    (27.08, rotulo('LA CLAVE') + titulo(f'El segundo descuento va sobre el {y("precio nuevo")}', 92, mt=30)),
    (31.0, caja('20 % de 200 = 40', 31.0, px=64) + caja('Quedan ' + y('S/ 160'), 33.5, px=64) + caja('10 % de 160 = 16', 35.12, 60, 64) + caja('Quedan ' + y('S/ 144'), 37.9, px=64)),
    (39.65, titulo(f'Pagas {y("S/ 144")}', 130) + caja('Respuesta: B) S/ 144', 40.7, 70, 74, V)),
    (41.3, fija(f'Los descuentos no se suman: {y("uno por uno")}.')),
])

# 29/12 · hubo (David)
reel('2026-12-29-hubo', 'LENGUAJE · VERBO HABER', 44.9, [
    (0, titulo(f'¿HUBO o {y("HUBIERON")} muchos postulantes?', 108) + nota('Casi todos dudan aquí', 3.92, 70, 56)),
    (5.6, pregunta('PREGUNTA', f'¿Cuál oración es {y("correcta")}?',
          [('A', 'Hubieron muchas vacantes', 7.28), ('B', 'Habían tres exámenes', 9.76), ('C', 'Habrá simulacros el sábado', 12.16),
           ('D', 'Han habido cambios', 14.72), ('E', 'Habían muchas dudas', 16.72)], 72)),
    (18.8, pausa(20.48, 21.44, 22.36, 22.9)),
    (22.9, rotulo('LA CLAVE') + titulo(f'Haber = existir<br>→ {y("siempre en singular")}', 92, mt=30) + nota('No tiene sujeto', 25.6, 60, 56)),
    (28.1, caja(y('Hubo') + ' vacantes', 28.16, px=64) + caja(y('Había') + ' tres exámenes', 29.36, px=64) + caja(y('Ha habido') + ' cambios', 30.96, px=64) + caja(y('Había') + ' dudas', 32.32, px=64)),
    (33.55, titulo('Ya está en singular:', 78) + titulo(f'{y("habrá")} simulacros', 104, 35.2, 30) + caja('Respuesta: C', 36.96, 70, 80, V)),
    (38.45, fija(f'Si puedes cambiarlo por «existir», {y("haber va en singular")}.')),
])

# 30/12 · encuentro (Katherine)
reel('2026-12-30-encuentro', 'FÍSICA · MRU', 46.3, [
    (0, titulo('Dos amigos caminan uno hacia el otro', 100) + nota(f'¿En cuánto tiempo {y("se encuentran?")}', 2.6, 70, 64)),
    (4.45, pregunta('PREGUNTA', f'Ana y Luis están separados {y("600 m")}. Ana avanza a 2 m/s y Luis a 3 m/s. ¿En cuántos minutos se encuentran?',
          [('A', '1 min', 14.24), ('B', '2 min', 15.52), ('C', '3 min', 16.92), ('D', '4 min', 18.2), ('E', '5 min', 19.36)], 56)),
    (20.55, pausa(22.16, 23.28, 24.0, 24.7)),
    (24.7, rotulo('LA CLAVE') + titulo(f'En sentidos contrarios, las velocidades {y("se suman")}', 92, mt=30)),
    (29.1, caja('2 + 3 = ' + y('5 m/s'), 29.2, px=72) + caja('600 ÷ 5 = ' + y('120 s'), 31.9, px=72) + caja('120 s = ' + y('2 min'), 35.1, px=72)),
    (37.85, titulo(f'Se encuentran en {y("2 minutos")}', 104) + caja('Respuesta: B) 2 min', 38.84, 70, 74, V)),
    (39.4, fija(f'Tiempo = distancia ÷ {y("suma de velocidades")}.')),
])

# 31/12 · tres vueltas (David)
reel('2026-12-31-tres-vueltas', 'MÉTODO · SIMULACRO', 35.5, [
    (0, titulo(f'¿Te quedas pegado y luego {y("te falta tiempo?")}', 108)),
    (3.35, titulo(f'Resuelve tu simulacro en {y("3 vueltas")}', 108)),
    (5.9, rotulo('VUELTA 1') + titulo(f'Solo lo que sabes hacer {y("al toque")}', 96, mt=30) + caja('Marca lo demás', 9.36, 70, 60)),
    (10.65, rotulo('VUELTA 2') + titulo(f'Las que sí puedes, pero piden {y("desarrollo")}', 92, mt=30)),
    (15.25, rotulo('VUELTA 3') + titulo(f'Revisa las {y("dudosas")} con el tiempo que queda', 92, mt=30) + nota('Así no dejas preguntas fáciles sin leer', 18.84, 60, 52)),
    (22.65, titulo('Pruébalo hoy', 104) + caja('📝 20 preguntas', 23.5, 70, 64) + caja('⏱️ Un cronómetro', 24.4, px=64) + caja('Anota cuántas en cada vuelta', 26.16, px=52)),
    (28.55, fija(f'Primero asegura lo que sabes, {y("después pelea lo difícil")}.')),
])

# 1/1 · año nuevo (Katherine)
reel('2027-01-01-ano-nuevo', 'PARA TI · AÑO NUEVO', 39.4, [
    (0, titulo(f'Feliz año,<br>{y("futuro cachimbo")}', 116) + el('🎆', None, 'font-size:120px;margin-top:60px')),
    (2.15, titulo(f'Un año para escribir {y("tu nombre")} en la lista de ingresantes', 90)),
    (6.75, titulo('No necesitas prometer 12 horas diarias', 88) + nota(f'Necesitas algo que sí puedas {y("cumplir mañana")}.', 10.05, 70, 58)),
    (13.1, titulo('Elige', 110) + caja('🎯 10 preguntas al día', 14.0, 60, 62) + caja('📘 Un curso que evitas', 16.24, px=62) + caja('⏰ Una hora fija', 18.6, px=62)),
    (21.1, titulo('Si un día fallas,', 96) + titulo(f'{y("retoma")} al día siguiente', 96, 24.16, 30)),
    (25.75, titulo('El año pasado no define este', 92) + nota(f'Lo que hagas hoy {y("sí suma")}.', 28.2, 80, 64)),
    (30.3, titulo(f'Comenta {y("tu meta")}', 110) + nota('y vuelve a leerla el día del examen', 31.3, 60, 56)),
    (33.55, titulo(f'Que este sea<br>{y("tu año")}', 130) + nota('De parte de MentePre', mt=90) + titulo('@mentepre.pe', 82, mt=20)),
])

# 3/1 · Túpac Amaru II (Katherine)
reel('2027-01-03-tupac', 'HISTORIA DEL PERÚ · VIRREINATO', 56.8, [
    (0, titulo(f'Una rebelión que hizo {y("temblar al virreinato")}', 104) + nota('¿Sabes en qué año empezó?', 3.12, 70, 56)),
    (4.8, titulo('José Gabriel Condorcanqui', 84) + nota(y('Túpac Amaru II'), 6.5, 30, 72) + caja('Apresó al corregidor Antonio de Arriaga', 8.8, 70, 52) + caja('e inició la gran rebelión', 11.28)),
    (13.3, pregunta('PREGUNTA', f'¿En qué año {y("ocurrió?")}',
          [('A', '1742', 15.04), ('B', '1780', 17.6), ('C', '1814', 19.92), ('D', '1821', 22.24), ('E', '1824', 24.56)], 76)),
    (26.9, pausa(28.56, 29.76, 30.64, 31.3)),
    (31.3, rotulo('LA CLAVE') + titulo('Ordena los hechos', 88, mt=30) + caja('1742 · Juan Santos Atahualpa', 33.76, 50) + caja(y('1780 · Túpac Amaru II'), 44.24)
          + caja('1814 · Rebelión del Cusco', 38.16) + caja('1821 · Independencia', 40.88)),
    (47.55, titulo(f'Empezó en {y("1780")}', 120) + caja('Respuesta: B) 1780', 48.6, 70, 78, V)),
    (49.25, fija(f'{y("1780")}: Túpac Amaru, antes de la independencia.')),
])

# 2/1 · semáforo de cursos (David)
reel('2027-01-02-semaforo', 'MÉTODO · PLAN SEMANAL', 34.3, [
    (0, titulo(f'¿Estudias lo que toca o lo que {y("te provoca?")}', 104)),
    (2.75, titulo(f'Arma tu semana en {y("10 minutos")}', 112)),
    (4.9, rotulo('PASO 1') + titulo(f'Escribe {y("todos")} tus cursos', 100, mt=30)),
    (7.45, rotulo('PASO 2') + titulo('Márcalos con un color', 80, mt=30) + caja('🟢 Lo dominas', 10.16, 60, 64) + caja('🟡 Dudas', 11.44, px=64) + caja('🔴 Te cuesta', 12.64, px=64)),
    (13.95, rotulo('PASO 3') + titulo('Reparte la semana', 84, mt=30) + caja('🔴 Más bloques', 15.96, 60, 64) + caja('🟡 Algunos', 17.52, px=64) + caja('🟢 Uno corto', 19.08, px=64)),
    (21.95, rotulo('PASO 4') + titulo(f'El domingo, preguntas {y("mezcladas")}', 92, mt=30) + nota('y vuelve a pintar', 24.6, 50, 56) + caja('De 🔴 a 🟡 = vas avanzando', 26.3, 60, 56)),
    (28.8, fija(f'Tu tiempo va donde están {y("tus errores")}.')),
])
