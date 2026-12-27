# Manejo de @nevux.app desde Claude (traspaso entre sesiones)

**Autorización de Rodrigo (27/12/2026):** "Hacete cargo de mi cuenta por completo". Claude publica en @nevux.app todo
el contenido del calendario (`docs/calendario-instagram-30-dias.md`) sin pedir permiso pieza por pieza.
Rodrigo no sube nada salvo lo que Claude le pida. **Nunca** cambiar la contraseña ni pedirla. Gastar plata en anuncios
solo con un monto que Rodrigo apruebe.

## Cómo se publica
- Windsor.ai, conector `instagram`, cuenta `nevux.app` (id 17841439255112405). Herramienta "Run write action" (execute_action)
  habilitada por Rodrigo el 27/12. Plan Free: una sola cuenta (Hogar Digital/Facebook quedó deseleccionada).
- Acciones: `create_video_post` (reel: video_url, cover_url, caption), `create_carousel_post` (image_urls en orden + caption),
  `create_story` (image_url o video_url ≤60 s; sin stickers de link/encuesta/música; se puede `user_tags`).
- Los archivos tienen que tener URL pública: van en `public/ig/...` y se sirven en `https://nevux.ar/ig/...` después de
  mergear a main (PR + merge squash con `gh api`, como siempre). Verificar con curl que dé 200 antes de publicar.
- Instagram publica al instante: para respetar horarios, usar `send_later` a la hora exacta (hora Argentina).
- Horarios: post 19:30 · historias 9:47, 13:17, 20:17.
- Después de publicar: avisar a Rodrigo con el link y anotar en `public/ig/agenda.json`.

## Voz de los reels
Rodrigo NO quiere la voz robótica (edge-tts). Flujo: Claude le pasa el guion → Rodrigo genera el audio con su voz (Manus)
→ lo manda → Claude lo pone en el video (`scripts/instagram/animado/subtitular.py <guion> <video> <out>` o reemplazando el audio)
con subtítulos sincronizados → publica. Reels sin voz (solo música) se pueden publicar directo.

## Pendiente al 27/12
- **Dom 27, 19:30:** reel `https://nevux.ar/ig/reels/tiendas-recorrido.mp4` (portada `tiendas-recorrido.jpg`,
  texto `public/ig/reels/tiendas-recorrido.txt`). 20:17: historia `https://nevux.ar/ig/historias/1227-3.jpg`.
- **Lun 28, 19:30:** reel cava "El que espera a marzo vs. el del 2 de enero" (`public/ig/reels/marzo-animado.mp4`).
  Esperando el audio de Rodrigo (guion en `scripts/instagram/animado/animado.py`, guion "marzo"). Falta el texto del posteo.
  Probar en el cierre una pregunta de una palabra ("¿Sos el de marzo o el de enero?"): hasta ahora ningún post tuvo comentarios.
- Seguir el calendario de 30 días.

## Datos reales (Windsor, 14–26/12)
Reels cava: 1.333 (precio), 1.242 (enero), 337 (responde). Otros reels: 114–153. Carruseles: 5–16 vistas. 0 comentarios en todo.
