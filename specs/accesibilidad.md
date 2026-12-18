# Auditoría de accesibilidad

Fecha: 18 de diciembre de 2026. Objetivo: **WCAG 2.2 nivel AA** (la base de la norma europea EN 301 549). Cubre los apartados 6 y 9 del [spec](spec.md) y la tarea T19.

## Cómo se comprobó

| Método | Qué cubre |
|---|---|
| Revisión del código, componente por componente | Semántica, etiquetas, orden de encabezados, foco, ARIA |
| axe-core 4 (reglas WCAG 2.0, 2.1, 2.2 AA y buenas prácticas) en Chrome | Escritorio, móvil de 320 px y "reducir movimiento"; también con el diagnóstico abierto, con errores y en sus 6 pasos |
| Medición de contraste píxel a píxel | Todo el texto sobre cristal y degradados, donde axe no puede decidir |
| Recorrido con Tab | Orden, foco visible, foco tapado por la barra fija, tamaño de las zonas, escritorio y ventana de 320×256 (zoom 400 %) |
| Espaciado de texto (1.4.12) y reflujo a 320 px (1.4.10) | Sin recortes ni desplazamiento horizontal |

**No se ha podido comprobar** (queda para personas): lector de pantalla real (VoiceOver en Safari y NVDA en Chrome), un móvil físico y el modo de alto contraste de Windows.

## Lo que se encontró y se arregló

| Criterio | Problema | Arreglo |
|---|---|---|
| 1.3.1 Información y relaciones | Al abrir el diagnóstico desaparecía el `h2`: los pasos (`h3`) saltaban de nivel | Un `h2` solo para lectores de pantalla mantiene el orden |
| 1.3.1 | Las etiquetas de los campos incluían el mensaje de error dentro del `label` (el nombre accesible salía "Nombre Escribe tu nombre") | `label` con `htmlFor` y error aparte, enlazado con `aria-describedby` |
| 1.3.1 / 4.1.2 | Las tarjetas del mazo usaban `role="group"` sobre un `article` (no permitido) y el `aria-roledescription` estaba en inglés | `div` con `role="group"`, descripción "tarjeta" y nombre con el título |
| 1.4.1 / 3.3.2 | El formulario de contacto no indicaba qué campos son obligatorios | Nota "Los campos con * son obligatorios", `*` y `aria-required` |
| 1.4.3 Contraste (texto) | El texto del diagnóstico sobre el halo naranja daba 2,6:1 a 4,3:1 | Texto más claro y halos más suaves: ahora ≥ 4,5:1 |
| 1.4.11 Contraste (no texto) | Bordes de campos, opciones y puntos del mazo con ~1,5:1 | Token nuevo `--control-border` (≥ 3:1 contra todos los fondos, con test) |
| 2.1.1 Teclado | En "reducir movimiento" la lista de fotos se desplaza pero no se podía enfocar | `tabIndex={0}` y `role="list"` |
| 2.5.8 Tamaño del objetivo | Casillas de privacidad de 20 px | 24 px (y la etiqueta entera ya era pulsable) |
| 4.1.2 / uso con teclado | El mazo no avisaba de que se maneja con flechas | Texto de ayuda para lectores de pantalla enlazado con `aria-describedby` |
| 1.3.1 | Los títulos de dos líneas se leían pegados ("negocioe") | Espacio entre líneas |
| 1.4.11 / alto contraste | Botones y tarjetas de cristal sin borde en modo de colores forzados | Borde real con `forced-colors` |

## Lo que ya cumplía

- Idioma de la página (`lang="es"`), título, `viewport` sin bloqueo del zoom, enlace "Saltar al contenido" y `main` enfocable (2.4.1, 3.1.1).
- Foco visible de 3 px en todos los controles y orden de tabulación lógico; ningún foco queda tapado por la barra fija (2.4.3, 2.4.7, 2.4.11).
- Animaciones: se reducen con la preferencia del sistema y hay botón de pausa para el carrusel y los nombres que giran (2.2.2, 2.3.3).
- Arrastrar las tarjetas tiene alternativa: flechas del teclado y puntos de 44 px (2.5.7).
- Cuestionario: `fieldset` con `legend`, radios y casillas reales, foco al título en cada paso, errores que dicen cómo corregir (3.3.1, 3.3.3).
- Fotos con texto alternativo, decoración oculta, iconos con nombre en los botones (1.1.1).
- Sin desplazamiento horizontal a 320 px y con espaciado de texto ampliado (1.4.10, 1.4.12).
- Contraste de pares texto/fondo comprobado por `tokens.test.ts`.

## Pendiente

1. **Aviso de privacidad y aviso legal**: el enlace del pie y de la casilla todavía no existe. Cuando se redacte, debe ser un enlace real con nombre claro.
2. **Prueba con lector de pantalla** (VoiceOver en Safari y NVDA o Narrator en Windows) del diagnóstico y del mazo de tarjetas, y revisión en un móvil real.
3. **Envío real (T17)**: al conectarlo, anunciar el resultado del envío con `role="status"` o `role="alert"` y mantener el foco en un sitio lógico.
4. **Declaración de accesibilidad**: la normativa española (Ley 11/2023, que traspone la Directiva europea de accesibilidad) puede no exigirla a una microempresa de servicios, pero es una buena práctica. Que lo confirme la persona que revise los textos legales (spec, apartado 7).
5. **Contraste con fotos**: si se añaden textos sobre fotografías, medirlos de nuevo con el script del apartado "Cómo se comprobó".
