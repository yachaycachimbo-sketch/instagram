# Reel semanal (explicación de la pregunta del miércoles)

1. `plantilla_reel.html`: animación 1080×1920 de ejemplo (pregunta de certezas). Para cada reel nuevo, copiar a `reels/AAAA-MM-DD/reel.html` y cambiar textos, datos visuales (grupos/elementos), alternativas, clave, desarrollo, respuesta y la fija. Mantener cabecera, paleta, barra de progreso y la función `frame(t)`.
2. `guion.txt` junto al reel: texto exacto enviado a ElevenLabs (números en letras, frases cortas).
3. Cuando llegue el MP3 elegido por Yenko (no se puede descargar desde el espacio de trabajo): medir pausas con `ffmpeg -i voz.mp3 -af silencedetect=noise=-35dB:d=0.25 -f null -`, armar `tiempos.json` (ver `ejemplo_tiempos.json`) y renderizar:
   `python3 sistema/reel/render_reel.py reels/AAAA-MM-DD/reel.html reels/AAAA-MM-DD/tiempos.json voz.mp3 reels/AAAA-MM-DD/yachay_reel.mp4`
   El audio NO se recorta: el video se adapta al audio.
4. Subir a GitHub y reemplazar en Buffer el post del miércoles por el reel (asset video, metadata instagram type reel, shouldShareToFeed true), manteniendo la fecha y hora.
Reglas: pregunta original verificada; la mención al examen solo como etiqueta pequeña («Tipo San Marcos …»), nunca decir que nuestra pregunta salió en el examen.
