# Manual de Marca: Blog Personal y Portfolio

## 0. Arquitectura de Ecosistema
> **Nota de Herencia:** El Blog Personal es la cara más visible de la marca **cdiezgil**. Al igual que GalopApp o Onzia, este proyecto hereda las normas fundacionales de la Marca Madre: Geist para interfaz y datos y Literata para el texto largo, el Grid de 8pt, la paleta de colores (Azul Marino Oscuro, Oro viejo, Gris Técnico), la regla del acento único y el ecosistema de texturas. 

## 1. Identidad y Logotipo
Al ser el espacio personal, no se utiliza un logotipo inventado adicional.
- **Logotipo Principal (Header):** Se utiliza el bloque tipográfico `{ cdiezgil }` (sin la preposición "by"). Los corchetes en Oro (`#C9A227`) y el texto en Blanco o Azul Marino, dependiendo del fondo.
- **Favicon / Avatar:** Se puede utilizar únicamente los corchetes dorados `{ }` sobre un fondo Azul Marino Oscuro como icono de perfil para máxima legibilidad en avatares pequeños.

## 2. Personalidad y Tono de Voz
El blog es el "diario del desarrollador". Es el lugar donde se explica la tecnología detrás de las herramientas, se comparten aprendizajes y se construyen conexiones.

- **Voz:** Cercana, didáctica, transparente y analítica.
- **Misión:** Desmitificar la complejidad técnica del procesamiento de datos en el deporte. Explicar el *cómo* y el *porqué* de las decisiones de ingeniería en los proyectos (GalopApp, Onzia).
- **Estilo de escritura:** Párrafos cortos, uso intensivo de bloques de código (Code blocks), listas claras y ejemplos reales. Menos marketing, más ingeniería honesta.

## 3. UI/UX Específica para el Blog

Aunque hereda los estilos globales, el blog tiene necesidades específicas de lectura a largo plazo:

### 3.1 Tipografía de Lectura (Reading Mode)
- **Titulares de Artículos (H1):** *Literata Medium* (500) en tamaño grande (Marca Madre §5.2).
- **Cuerpo del texto (Body):** *Literata* (400), la cara de lectura del ecosistema (Marca Madre §5.2). No Geist: leer mil palabras no es leer un dashboard. Interlínea amplia (1.65) y línea de menos de 80 caracteres.
- **Bloques de Código (Code Snippets):** Se presentarán siempre en cajas con fondo Azul Marino Oscuro (o una variante ligeramente más clara como `#1A2235` para contrastar con el fondo) y tipografía monoespaciada (idealmente Geist Mono si está disponible, o en su defecto un *fallback* a fuentes *monospace* clásicas). Los bordes de los bloques de código pueden tener un acento sutil en Oro en el lateral izquierdo.

### 3.2 Uso de Texturas
- **Fondo de Lectura:** Se recomienda el fondo de página del modo activo —marfil en claro, navy en oscuro (Marca Madre §4.1)— con la **Trama de Puntos (Dot Grid)** muy sutil, dándole el aspecto de un cuaderno de ingeniería o plano técnico, sobre el que descansan las tarjetas (`--surface`) que contienen el texto de los artículos.
- **Portadas de Artículos:** Pueden utilizar el fondo **Metal Cepillado Oscuro** con el título superpuesto en Blanco y la categoría en Oro, para darle una estética muy premium a la cabecera de cada post.

## 4. Botonería y Llamadas a la Acción (CTAs)
- **Suscribirse a la Newsletter / RSS:** Botón sólido primario en Oro (`#C9A227`) con texto en Azul Marino.
- **Tags y Categorías:** Botones *Ghost* (contorno fino en Oro o Azul) para mantener la interfaz limpia pero organizada.
