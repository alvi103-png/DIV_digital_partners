# DIV · Digital Partners: especificación de la web (versión 1)

Estado: borrador para revisión. Fecha: 27 de noviembre de 2026.

Los textos entre comillas de este documento están aprobados.

## 1. Objetivo

La web es la carta de presentación de la empresa. Debe permitir que una persona:

1. Entienda qué hace DIV y a quién ayuda.
2. Conozca el catálogo de servicios.
3. Contacte mediante un formulario.

## 2. Público

- Pymes y autónomos: negocios pequeños de cualquier sector.
- Personas poco técnicas, con poco tiempo, que quieren centrarse en su negocio.
- España y Latinoamérica, con trabajo en remoto.

## 3. Idioma y tono

- Tres idiomas: **español** (principal, en `/`), **inglés** (`/en/`) y **catalán** (`/ca/`). Cada uno es una página propia con su `lang`, título y descripción.
- El español es neutro y trata al visitante de **tú**; el inglés y el catalán siguen el mismo tono cercano. Los textos en inglés y catalán los revisa una persona nativa antes de publicar.
- El idioma no se cambia solo: la persona lo elige con el selector de la barra (o el pie).
- Lenguaje sencillo, sin jerga técnica.
- Mensajes centrados en el beneficio: ahorrar tiempo y simplificar el día a día.

## 4. Marca e identidad visual

**Referencia visual: [design/maqueta-v5.html](../design/maqueta-v5.html).** Es una guía a partir de la cual DIV irá desarrollando su propio diseño. Donde la maqueta y este documento difieran, **manda este documento**. Las demás maquetas quedan solo como historial.

La identidad visual debe sentirse propia de DIV y no parecer una web generada con Claude ni una plantilla.

### 4.1 Nombre y logo

- Nombre visible: **DIV**, acompañado de **Digital Partners**. Sustituye a "raíz" en todas partes.
- No hay logo todavía: el nombre se muestra solo en texto.
- En móvil se puede mostrar solo "DIV".

### 4.2 Colores

Paleta de partida, sin color crema.

| Nombre | Código | Uso |
|---|---|---|
| Blanco | `#FFFFFF` | Fondo principal |
| Berenjena | `#67204D` | Color de marca, iconos y acentos |
| Berenjena hondo | `#3D102C` | Menú, botón principal y pie |
| Lila | `#F4EAF1` | Tarjetas de servicios |
| Lila intenso | `#E9D6E3` | Sección de proceso |
| Sol | `#FFE9AE` | Sección de las socias |
| Mango | `#FFB000` | Halo de la portada e ilustraciones |
| Terracota | `#F05A35` | Acento, foco e ilustraciones |
| Magenta | `#E83E83` | Ilustraciones |
| Carbón | `#221C24` | Texto |
| Texto secundario | `#4F4854` | Texto de apoyo |

### 4.3 Estilo

- Tipografía de partida: **Instrument Sans**, una sola familia. Abierta a cambios.
- Fondo claro con un halo grande de color en la portada.
- Tarjetas redondeadas con sombra suave, ilustración propia e icono.
- Iconos de **Lucide**.
- Menú y botones en forma de píldora.
- Efectos al pasar el cursor en tarjetas, pasos del proceso y círculos de las socias. Ninguna información depende de ellos.

### 4.4 Reglas de diseño

1. Escala tipográfica pequeña y coherente.
2. Títulos de tarjeta más pequeños que los de sección.
3. Peso 400 para el texto y 400 o 500 para los títulos.
4. Títulos rectos, sin cursivas.
5. Texto de las tarjetas 1 px más pequeño que el texto similar de fuera.
6. Texto de los botones 1 px más pequeño que el de alrededor.
7. Cuanto más grande la letra, menos espaciado entre letras.
8. Interlineado ajustado en los títulos grandes.
9. Aire entre secciones.
10. Títulos de varias líneas equilibrados, sin palabras sueltas en la última.
11. Sin etiquetas decorativas, insignias ni botones redundantes.
12. Una sans serif para el texto y una sola familia para todos los títulos.
13. Cuando se usen fotos, que sean reales y de calidad.

La versión 1 se publica con ilustraciones propias en los servicios. Las fotos reales se añaden más adelante, empezando por una de las socias en la sección Nosotras.

## 5. Estructura y contenido

La web es **una sola página** con este orden.

### 5.1 Barra superior

- Siempre visible al desplazarse.
- Nombre a la izquierda y menú en píldora con **Servicios**, **Proceso**, **Nosotras** y **Contacto**.
- En móvil se muestran "DIV", **Servicios** y **Contacto**.

### 5.2 Portada

- Título: **"Ideas diferentes. Soluciones reales."** a la izquierda.
- A la derecha, texto: "Páginas web, automatizaciones e inteligencia artificial para negocios que quieren crecer sin complicarse." Debajo, una flecha de puntos decorativa (se oculta en móvil).
- Debajo, el formulario de contacto del apartado 5.6, en una tarjeta flotante.

### 5.3 Servicios

- Título: "Todo lo digital de tu negocio, en un solo lugar".
- Texto: "Elige un servicio o combínalos. Todos están pensados para funcionar juntos."
- El catálogo es provisional: debe poder añadirse, quitarse o cambiarse un servicio con facilidad.

| Servicio (título de la tarjeta) | Descripción |
|---|---|
| Páginas web | "Creamos tu web o mejoramos la que ya tienes, para que sea rápida y fácil de actualizar." |
| Automatizaciones | "Menos tareas repetidas: llega un formulario, se guarda en tu lista de clientes y sale la respuesta por WhatsApp." |
| Soluciones para el día a día | "Soluciones digitales a medida para simplificar la gestión de tu negocio." |
| Inteligencia artificial | "Un asistente que atiende por ti, responde dudas y propone horarios a tus clientes." |

Las tarjetas se muestran en dos columnas (una en móvil).

**SEO y marketing no se ofrecen** y no deben aparecer en ningún texto.

No se ofrecen tiendas en línea por ahora.

Cualquier recomendación de la web, incluida la del diagnóstico (apartado 5.8), usa solo estos cuatro servicios y sus nombres.

### 5.4 Proceso

Título: "Cuatro pasos, sin sorpresas". Pasos en filas numeradas, con icono y líneas de separación.

1. **Escuchamos:** "Una llamada para entender tu negocio y tus metas."
2. **Proponemos:** "Solución, tiempos y precio claros desde el inicio."
3. **Construimos:** "Avances semanales que puedes ver y comentar."
4. **Crecemos:** "Medimos, ajustamos y seguimos a tu lado."

### 5.5 Nosotras

- Iniciales **V** y **D**, sin fotos por ahora.
- Título: "Viviana y Damaris".
- Texto: "Dos socias que unen diseño, tecnología y estrategia. Hablamos claro y construimos soluciones que de verdad usas."

### 5.6 Contacto

El formulario está en la portada.

- Título: "¿Hablamos de tu proyecto?"
- Texto: "Te escribimos en menos de 24 horas hábiles."

| Campo | Obligatorio | Validación |
|---|---|---|
| Nombre | Sí | No vacío |
| Email | Sí | Formato de correo válido |
| Mensaje breve | Sí | No vacío |
| Aceptación del aviso de privacidad | Sí | Casilla sin marcar por defecto, con enlace al aviso |

- Botón de envío: "Quiero que me contacten".
- Si falta un dato o es incorrecto, se indica cuál y cómo corregirlo, sin borrar lo escrito.
- Al enviar con éxito: "¡Gracias! Te escribimos en menos de 24 horas hábiles."
- Si falla el envío: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos."
- Los mensajes enviados llegan a un correo con el dominio propio de DIV, que puedan leer Viviana y Damaris. La dirección está pendiente hasta comprar el dominio.
- Se reserva espacio en el diseño para añadir más adelante correo y teléfono. Mientras no existan, no se muestran datos vacíos ni de ejemplo.

### 5.7 Cierre y pie

Antes del pie, un cierre con el título "Empieza por contarnos qué necesitas" y el botón **Cuéntanos tu proyecto**, que lleva al formulario.


- "© 2026 DIV · Digital Partners".
- Enlace al aviso de privacidad.

### 5.8 Diagnóstico digital

Bloque con `id` "diagnostico", entre la frase destacada y el contacto. Ayuda a quien no sabe por dónde empezar. Las preguntas viven en `src/data/diagnostic.ts` y las reglas en `src/lib/ui/diagnostic.ts`.

- Título: "¿No sabes por dónde empezar? Empecemos por escucharte."
- Texto: "Responde 6 preguntas sencillas sobre tu negocio y te diremos qué te conviene más. Sin tecnicismos y sin compromiso."
- Botón: "Hacer el diagnóstico". Abre el cuestionario en el mismo sitio, sin página nueva. No es un botón de contacto: no lleva al formulario.

**Pasos.** Se indica "Paso X de 6" y se puede volver atrás sin perder lo respondido.

| Paso | Título | Preguntas |
| --- | --- | --- |
| 1 | "Primero, cuéntanos sobre tu negocio" | Tipo de negocio y sector. Una opción de cada, obligatorias |
| 2 | "¿Dónde estás hoy en lo digital?" | Situación digital. Varias opciones, mínimo una |
| 3 | "¿Qué te gustaría conseguir?" | Objetivos. Varias opciones, mínimo una |
| 4 | "¿Qué tareas te roban más tiempo?" | Tareas (varias) y horas a la semana (una). Todo opcional |
| 5 | "Plazos y presupuesto" | Plazo y presupuesto. Una opción de cada, obligatorias |
| 6 | "¿Cómo te contactamos?" | Nombre\*, email\*, nombre del negocio o web, teléfono, "¿Algo más que debamos saber?" y aceptación del aviso de privacidad\* |

Los rangos de presupuesto (menos de 1.500 €, 1.500 – 5.000 €, más de 5.000 € y "Aún no lo sé") son provisionales. Los elige la persona que responde: no son precios de DIV.

**Recomendación.** Pueden salir varios servicios, siempre con los nombres del apartado 5.3. Cada uno lleva una frase que explica el porqué según lo respondido.

| Servicio | Se recomienda si |
| --- | --- |
| Páginas web | La situación incluye "sin web", "web mejorable" o "web que funciona y quiere crecer", o el objetivo es que la encuentren en Google o conseguir clientes |
| Automatizaciones | Hay alguna tarea marcada, el objetivo es ahorrar tiempo o gestionar reservas o citas, o la situación es "muchas herramientas sueltas" |
| Soluciones para el día a día | El objetivo es ordenar clientes y datos o una app para clientes, o las tareas incluyen facturas o seguimiento |
| Inteligencia artificial | El objetivo es usar IA, o la tarea es responder emails y WhatsApp |

Si no sale ninguno, se recomienda Páginas web.

**Pantalla final.**

- Título: "Gracias, {nombre}. Este es tu punto de partida."
- Recomendaciones, resumen de las respuestas y botón "Volver a empezar", que borra todo y vuelve al paso 1.
- Cierre: "Te escribimos en menos de 24 horas hábiles."
- Mientras el envío no esté conectado, la pantalla avisa con honestidad de que no se envía nada y no promete lo contrario. El aviso se quita al conectar el envío.

**Reglas.**

- No aparecen SEO, marketing ni tiendas en línea.
- Ningún botón promete una reserva o una agenda. Las opciones sobre citas y reservas describen lo que quiere la persona, no un servicio de DIV.
- Las respuestas no se guardan ni se registran en el navegador. Solo existen en pantalla hasta que se envían.
- Accesibilidad: cada pregunta es un `fieldset` con `legend`, con radios y casillas reales. El foco pasa al título al cambiar de paso, los errores dicen cómo corregirlos, las zonas táctiles miden 44 px o más y las animaciones se reducen si el dispositivo lo pide.

## 6. Requisitos generales

- Se ve y se usa bien en móvil, tableta y ordenador, sin desplazamiento horizontal.
- Se puede navegar con teclado y el foco es visible.
- El texto tiene contraste suficiente para leerse con comodidad.
- Las animaciones se reducen si el dispositivo del visitante lo pide.

## 7. Privacidad

- La web recoge datos personales y tiene visitantes en España, así que necesita **aviso de privacidad** y aceptación expresa en el formulario.
- Una persona entendida en la materia debe revisar los textos legales antes de publicar, incluidos los requisitos de España y de los países de Latinoamérica.
- DIV tiene su base en **Barcelona (España)**. Los textos deben ajustarse al RGPD y a la normativa española de protección de datos, y hay que confirmar qué exige la ley de servicios de la sociedad de la información (LSSI), como un **aviso legal**.

## 8. Alcance

**Entra en la versión 1:** las secciones del apartado 5 (incluido el diagnóstico digital), el aviso de privacidad y la adaptación a móvil.

**Queda para más adelante:** logo, precios, casos de éxito y testimonios, blog, venta o pago en línea en esta web, calendario de citas, correo y teléfono visibles, fotos de las socias y más idiomas además de español, inglés y catalán.

**Fecha objetivo de publicación:** finales de diciembre de 2026.

## 9. Criterios de aceptación

- [ ] El nombre aparece como DIV · Digital Partners y no queda ninguna mención a "raíz".
- [ ] Se muestran los cuatro servicios y no hay menciones a SEO ni marketing.
- [ ] Todos los botones de contacto llevan al formulario, salvo "Hacer el diagnóstico" y el botón de la portada, que abren el cuestionario. Ninguno promete una agenda o reserva.
- [ ] El diagnóstico se completa en móvil y con teclado, y su recomendación solo menciona los cuatro servicios.
- [ ] Un diagnóstico de prueba llega a las dos socias.
- [ ] El formulario no se envía sin los tres campos válidos y la privacidad aceptada.
- [ ] Un mensaje de prueba llega a las dos socias.
- [ ] La página se puede usar completa en móvil y con teclado.
- [ ] Los textos publicados coinciden con los de este documento.

## 10. Pendientes

| Tema | ¿Bloquea la publicación? |
|---|---|
| Personalizar el diseño para que no se parezca a la plantilla de referencia | Sí |
| Redactar y revisar el aviso de privacidad y, si corresponde, el aviso legal | Sí |
| Crear el correo con dominio propio que recibirá los mensajes (depende del dominio) | Sí |
| Conectar el envío del diagnóstico (T17), quitar su aviso de "no envía" y confirmar que la frase de las 24 horas es cierta | Sí |
| Revisar los rangos de presupuesto del diagnóstico | No |
| Elegir y registrar el dominio | Sí |
| Elegir la tipografía definitiva | Sí |
| Cerrar el catálogo definitivo | No |
| Logo | No |
