# Dog Signals V3 - contenido educativo

Fecha editorial: 8 de diciembre de 2026. Idioma de la interfaz y los contenidos: inglés, como la app existente.

## Alcance implementado

20 lecciones: la lección fotográfica original sobre lip licking y 19 nuevas lecciones con fotografías y situaciones hipotéticas. Cada nueva lección incluye un objetivo observable, tres conceptos, un ejemplo razonado, una pregunta guiada, tres preguntas de práctica con feedback específico por opción, un recap y una propuesta de transferencia segura. Son 76 preguntas nuevas, no 76 lecciones.

| Recorrido | Contenido |
| --- | --- |
| Understand their language - 6 | Lip licking (original), cuerpo completo, necesidad de espacio, cola, juego y pausas, sonidos en contexto |
| Everyday situations - 7 | Ladridos, visitas, encuentros entre perros, recursos, tiempo a solas, ruido y miedo, paseos |
| Your first dog - 7 | Adaptación, aprendizaje con recompensas, socialización, baño, necesidades y enriquecimiento, manipulación cooperativa, cambios de comportamiento |

10 guías de consulta: antes de adoptar; primeros días; paseos y baño; necesidades; perros mayores; niños y perros; mordisqueo de cachorros; ayuda profesional; seguridad inmediata; notas de observación. Glosario de 11 términos.

El catálogo sustituye los apartados educativos marcados como “coming soon”. Las recomendaciones existentes llevan a la lección correspondiente. La guía práctica sigue siendo una sección independiente del recorrido Your first dog.

## Decisiones de diseño instruccional

- Conservamos Learn → Try with help → Practice → Recap.
- El objetivo usa una acción que puede evaluarse: describir, distinguir, elegir o planificar.
- El ejemplo trabajado muestra el razonamiento antes de pedir una respuesta independiente.
- La práctica usa situaciones distintas del ejemplo y de la pregunta guiada.
- Cada distractor tiene una explicación específica. “I'm not sure yet” permite reconocer incertidumbre sin forzar una adivinanza.
- El primer resultado se conserva al revisar respuestas. El resultado actual puede mejorar sin reescribir el primero.
- No hay barrera de nota mínima: el feedback enseña y el recap permite continuar.
- El recap incluye una acción segura y una invitación a recuperar el razonamiento otro día. No se pide provocar conductas ni repetir situaciones riesgosas.
- Cada lección usa una fotografía en Learn y Try with help, y otra diferente en Practice. La primera pregunta evalúa observación visible; las otras dos separan contexto hipotético y respuesta. Una imagen estática no demuestra reconocimiento de conductas en tiempo real. La lección original conserva sus fotografías.
- Las estimaciones de 6–9 minutos son editoriales, todavía no se midieron con participantes.

El diseño se informa en Pashler et al. (IES, 2007), especialmente ejemplos trabajados, recuperación y preguntas explicativas. Eso no constituye validación empírica de Dog Signals. El siguiente estudio de usabilidad debe evaluar comprensión, carga de lectura, calidad de distractores y transferencia a situaciones nuevas.

## Criterios editoriales de comportamiento

Observación, interpretación y respuesta se mantienen separadas. Una señal aislada no diagnostica una emoción, y un acierto en el quiz no certifica seguridad. Se presentan diferencias individuales y límites de imágenes estáticas. No se enseñan confrontación, castigos físicos, pruebas de tolerancia con recursos ni exposición intensa como solución universal.

La orientación sobre aprendizaje sigue la posición AVSAB de métodos basados en recompensas. Las secciones clínicas distinguen apoyo educativo de diagnóstico o tratamiento individual. Las referencias a atención profesional aparecen donde son relevantes al tema, sin reinstalar el aviso general que se quitó del dashboard.

## Base bibliográfica y trazabilidad

Las 27 referencias completas, URLs, tipos de evidencia y límites están en `curriculum.js`, en `DOG_CURRICULUM.sources`, y en Sources dentro de la app. Cada lección y guía incluye una lista de IDs que permite rastrear sus fundamentos. No se copiaron pasajes extensos; los escenarios y las preguntas son originales.

| Tema / afirmación central | Referencias principales | Límite editorial |
| --- | --- | --- |
| Señales en contexto | Dogs Trust, RSPCA, Albuquerque et al. 2018 | Un gesto no permite afirmar una emoción universal |
| Movimiento de la cola | Siniscalchi et al. 2013 + orientación contextual | No convertir lateralización experimental en test práctico de seguridad |
| Juego y comunicación | Byosiere et al. 2016; Horowitz 2009 | Observar a ambos participantes; una reverencia no garantiza una interacción segura |
| Vocalizaciones | Faragó et al. 2017; Merck | Reconocimiento grupal en experimentos no equivale a diagnóstico por audio |
| Métodos de aprendizaje | AVSAB 2021/2025; Vieira de Castro et al. 2020 | Diferenciar consenso profesional y comparación no aleatorizada |
| Visitas y recursos | Dogs Trust; Battersea | Manejo preventivo; no protocolo casero para casos con mordidas |
| Ausencias y cambios | Merck; Horowitz 2009 | Destrucción o una expresión facial no establecen causa o intención |
| Miedo al ruido | Riemer 2023 | Calidad de evidencia desigual según intervención; sin prescripción de fármacos |
| Socialización | AVSAB 2008 | Balance de desarrollo y riesgos sanitarios con asesoramiento local |
| Necesidades / olfato | RSPCA Australia; Duranton & Horowitz 2019 | Enriquecimiento no presentado como cura de trastornos |
| Manejo clínico / edad / dolor | Riemer et al. 2021; AAHA 2023; Malkani et al. 2024 | Signos superpuestos requieren evaluación; revisar corrigenda del trabajo de dolor |
| Diseño instruccional | Pashler et al. 2007 | Aplicación de principios, no prueba de eficacia de la app |

La selección incluye investigación y orientación de EE. UU., Reino Unido, Portugal, Italia, Hungría, Austria, Brasil, Francia y Australia. No es una revisión sistemática ni un consenso de todos los especialistas del mundo. Los estudios experimentales breves se usan dentro de sus límites; cuando se revisó un abstract, la ficha lo indica. Se consultaron documentos completos disponibles y guías institucionales; el nivel de acceso no fue uniforme. Ningún autor u organización citada revisó o avaló esta app. Falta una revisión externa de contenido por un profesional cualificado de comportamiento canino.

## Secciones experimentales: estado honesto

- Sounds in context ofrece contenido y una lección de situaciones escritas. **No incluye todavía una biblioteca de audios reales.** Esa función requiere clips con permisos, metadatos de contexto y revisión de adecuación; no se sustituyeron por sonidos inventados.
- Photo observation notebook permite mostrar una foto local y guardar un registro escrito. Es una actividad autoguiada funcional. **No es análisis de imágenes por IA ni procesa video.** La foto no se transmite ni se guarda; los textos se guardan localmente por cuenta. Reemplaza el mockup que simulaba una función inexistente.
- El servicio de chat de Supabase no se cambió. La nueva bibliografía respalda el contenido educativo, **no implica que el backend del chat haya sido conectado a esas fuentes**. Esa integración sigue pendiente y requiere revisar su implementación.

## Integración técnica

Se agregan `curriculum.js`, `learning.js` y `learning.css` a la V3 existente. Se conserva la configuración de Supabase y las funciones de autenticación y consulta al chat. La lección fotográfica original, sus respuestas y su mecanismo de registro de investigación se mantienen.

El nuevo progreso se guarda en `accounts[userId].progress.curriculum[lessonId]`, junto a `progress.lipLicking`, sin reemplazarlo. Las notas están en `accounts[userId].observationNotes`. Ambos usan el almacenamiento local que ya tenía la app. No hay nueva tabla, migración, clave ni política RLS. El texto de interfaz especifica que no existe sincronización entre dispositivos.

Las nuevas lecciones no se presentan como registros del protocolo de investigación original: no envían sus resultados a Netlify Forms ni se suman a los campos originales de la lección de lip licking.

Los datos educativos se editan en `build_content.py`; ejecutar `python build_content.py` regenera `curriculum.js`. El motor de interfaz está separado del contenido.

## Verificación

- Flujos de las 19 lecciones, sus 76 preguntas, validación de selección y feedback.
- Revisión de respuestas sin alterar el primer resultado; persistencia y regreso al recap.
- Separación entre cuentas y normalización de estados guardados incompletos.
- Escape de textos, notas, validación de tipo/tamaño de imagen, revocación de URL temporal y ausencia de transmisión de fotos.
- Pruebas de integración con sesión de autenticación simulada: acceso anónimo, rutas, lección nueva completa, guardado, foto/lección guiada original, chat, guías y cierre de sesión.
- Sintaxis de todos los scripts integrados.

La sesión simulada se utiliza solo en el test; no se publica un bypass de autenticación. Los tests no verifican credenciales reales ni la disponibilidad de Supabase. La revisión visual en navegador y las pruebas con usuarios deben distinguirse de las verificaciones de DOM y lógica.


## Revisión del formato fotográfico

Las 19 nuevas lecciones reproducen la secuencia visual original: dos ejemplos contrastados, fotografía con ampliación, razonamiento trabajado, práctica guiada con la misma foto, práctica independiente con otra foto y recap. Los conceptos adicionales se conservan en un desplegable. Se reutilizan algunas fotos en temas relacionados; ninguna pareja aprendizaje/práctica repite imagen dentro de una lección.

Las 19 fotografías, autores, fuentes, licencias y cambios están en PHOTO_CREDITS.md y visual-content.json. Los resultados de la evaluación escrita anterior se conservan en previousAttempt; las respuestas no se trasladan a preguntas nuevas. La lección original y la integración Supabase no cambian.
