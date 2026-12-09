# Dog Signals V3 - Sistema de diseño

Versión 1.0 - 8 de diciembre de 2026

## Dirección visual

Una interfaz cálida y clara para aprender a observar el lenguaje corporal de los perros. El color organiza el contenido; la jerarquía de texto y las acciones indican qué hacer después. Se aplica sobre V3, conservando el flujo y las integraciones existentes.

## Paleta y función

| Token CSS | Color | Uso |
| --- | --- | --- |
| `--ds-bg` | `#FAFAF6` | Fondo general y navegación |
| `--ds-surface` | `#FFFFFF` | Tarjetas neutras, campos y respuestas |
| `--ds-ink` | `#202620` | Títulos y texto principal |
| `--ds-muted` | `#4D584F` | Descripciones y metadatos |
| `--ds-action` | `#245443` | Botones principales, enlaces y foco |
| `--ds-hover` | `#193D30` | Hover del botón principal |
| `--ds-pressed` | `#123025` | Botón principal presionado |
| `--ds-learn` | `#EDE2F5` | Lección principal y ejemplos educativos |
| `--ds-support` | `#E5EDDF` | Preguntas, perfil, selección y progreso |
| `--ds-highlight` | `#FFF2CC` | Tarjetas de sugerencias y personalización |
| `--ds-neutral` | `#F0F1EC` | Contenido futuro |
| `--ds-badge` | `#E4E7E0` | Etiquetas de lección y de concepto |
| `--ds-divider` | `#D9DED5` | Separadores decorativos |
| `--ds-control` | `#65705F` | Bordes necesarios para identificar campos y opciones |

El amarillo manteca se usa como relleno de tarjetas con texto oscuro. No se usa como texto ni como indicador aislado. El estado seleccionado conserva texto, borde, indicador o atributos semánticos además del color. Los avisos urgentes conservan una superficie roja suave y contenido explícito.

## Tipografía

Se mantienen las fuentes que ya carga V3: **Bricolage Grotesque** para títulos y **Figtree** para lectura y controles. No se añade otra dependencia de fuentes.

| Elemento | Tamaño escritorio | Peso | Interlineado | Interletrado |
| --- | --- | --- | --- | --- |
| H1 | 30-44 px fluido | 800 | 1.15 | -0.02 em |
| Título de lección principal | 26-34 px fluido | 700 | 1.20 | -0.015 em |
| H2 | 28 px | 700 | 1.23 | -0.015 em |
| H3 / título de tarjeta | 22 px | 700 | 1.27 | -0.01 em |
| Cuerpo | 16 px | 400 | 1.55 | normal |
| Botones | 16 px | 700 | 1.40 | normal |
| Etiqueta breve superior | 13 px | 700 | 1.50 | 0.06 em |

En móvil: H1 30 px / 1.18, H2 25 px y título principal 28 px. No estrechar el interletrado de párrafos. Las etiquetas en mayúscula son breves. El contenido extenso queda alineado a la izquierda.

## Espaciado y composición

Escala base: **4, 8, 12, 16, 20, 24, 32, 36 y 48 px**.

- Etiqueta a título: 12 px.
- Título a descripción: 12-16 px.
- Descripción a acción principal: 24 px.
- Separación entre tarjetas: 20 px escritorio, 16 px móvil.
- Padding de tarjetas: 24 px escritorio, 20 px móvil.
- Padding de la lección destacada: 32 px escritorio, 20 px móvil.
- Separación entre secciones: 36 px.
- Título principal: máximo 26 caracteres aproximados por línea (`26ch`). Descripción del hero: `52ch`. Ejemplos educativos: `65ch`.

Los espacios superiores e inferiores se definen por relación entre bloques. No añadir márgenes grandes independientes a cada línea de texto. Evitar alturas fijas en tarjetas de contenido.

## Componentes

### Dashboard

La lección principal usa lila, la entrada a preguntas usa salvia y las sugerencias o la invitación a personalizar usan manteca. Las tarjetas de conceptos usan un fondo neutro y la etiqueta de disponibilidad. Se conserva el contenido existente, incluidos los estados con y sin perfil y el progreso real.

La opción B ya se aplica al dashboard: lección principal a la izquierda y preguntas a la derecha. Sin perfil, la tarjeta manteca de personalización aparece debajo de preguntas. Las sugerencias quedan debajo del bloque principal. La guía aparece antes de las ideas futuras, que se agrupan en un desplegable cerrado por defecto. Por debajo de 900 px se usa una columna, con el mismo orden de lectura y teclado. No se modifica la clasificación por personas ni las rutas de aprendizaje.

### Iconos

Los iconos de tarjetas del dashboard miden 32 px; el acceso a preguntas y la guía, 30 px. La navegación lateral conserva sus tamaños actuales. Los iconos acompañan un título o una etiqueta; no sustituyen instrucciones.

### Botones y enlaces

Botón principal verde oscuro, texto blanco, radio 12 px y altura mínima 48 px. Hover y presionado tienen tonos definidos. Deshabilitado conserva texto blanco sobre verde gris oscuro. Los enlaces usan verde y un subrayado o tratamiento de enlace ya presente en V3. No usar amarillo para acciones principales.

### Navegación

Fondo neutro. La sección activa usa salvia, texto en negrita y el indicador lateral existente. Se conserva el menú móvil y sus eventos.

### Tarjetas y contenido educativo

Radio general 16 px y borde decorativo suave. La lección destacada usa una sombra tenue. Los ejemplos educativos usan lila con texto oscuro. Evitar aplicar sombras a todos los elementos o encerrar cada párrafo en una tarjeta.

### Formularios, práctica y chat

Campos blancos con borde visible, foco verde y placeholder oscuro. Las opciones seleccionadas usan fondo salvia y borde verde. Los botones seleccionados de contexto mantienen texto blanco sobre verde. El chat conserva burbujas de usuario verdes con texto blanco y respuestas blancas. Los mensajes de error conservan texto rojo oscuro.

## Contraste verificado

Cálculo de luminancia sRGB sobre los colores sólidos declarados:

| Combinación | Contraste mínimo |
| --- | --- |
| Texto principal sobre las siete superficies del sistema | 12.36:1 |
| Texto secundario sobre las mismas superficies | 5.95:1 |
| Verde de enlaces sobre las mismas superficies | 6.93:1 |
| Blanco sobre botón verde | 8.66:1 |
| Blanco sobre hover | 11.99:1 |
| Blanco sobre presionado | 14.24:1 |
| Blanco sobre botón deshabilitado | 7.44:1 |
| Bordes de controles sobre las superficies | 4.16:1 |

Los bordes decorativos suaves no identifican por sí solos un control. El foco usa contorno de 3 px con separación de 4 px. El diseño respeta la preferencia de reducir movimiento. Estos resultados verifican las combinaciones declaradas; no equivalen a certificar la accesibilidad completa de la aplicación.

## Implementación y protección de V3

`design-system.css` se carga después de los estilos existentes mediante una línea agregada a `index.html`. El layout B agrega contenedores exclusivamente en la plantilla Home. La hoja contiene los tokens y las reglas de componentes. Algunas declaraciones usan `!important` para superar las reglas heredadas del HTML exportado. Los cambios futuros de paleta deben hacerse aquí.

En la aplicación inicial del sistema se verificó que los **10 bloques de script eran idénticos byte por byte**. En la incorporación del layout B, el único cambio de JavaScript está dentro de la plantilla de Home: contenedores de presentación, orden de tarjetas y un desplegable nativo para conceptos. Permanecen intactos Supabase, autenticación, claves de almacenamiento, progreso, chat, onboarding, atributos de eventos y dependencias externas. Se verificó también la sintaxis de los scripts inline con Node.

No se ha realizado una prueba autenticada con una cuenta del usuario. La identidad del código reduce el riesgo funcional, pero no sustituye una comprobación visual y de uso de todas las pantallas.

### Revisión de uso

Comprobar Home general y con perfil, menú móvil, inicio de sesión, pasos de práctica, recapitulación y chat. Revisar foco de teclado, zoom, reflujo y combinaciones calculadas por el navegador. No introducir datos de prueba en cuentas reales.

### Reversión

Quitar la línea `<link rel="stylesheet" href="./design-system.css">` de `index.html` restaura la presentación anterior, sin cambios de datos ni migraciones.

## Validación del layout B

Se renderizó la plantilla Home en cuatro estados: con y sin perfil, con y sin lección completada. Los atributos de navegación y acciones coinciden con los de la versión anterior. Se comprobaron progreso, personalización condicional, orden de la guía, conceptos cerrados por defecto, HTML balanceado y ausencia de botones anidados. Los scripts inline pasan la comprobación de sintaxis. Todo el código fuera de la plantilla Home permanece idéntico.
