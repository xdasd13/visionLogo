# VisionLigo

**VisionLigo** es una plataforma web que integra servicios de inteligencia artificial de Azure para ofrecer soluciones de visión por computadora, procesamiento de lenguaje natural y asistencia virtual.

##  Características Principales

### 1. **Visión por Computadora (OCR)**
Extrae texto de imágenes utilizando Azure Computer Vision API.
- Reconocimiento óptico de caracteres (OCR)
- Soporte para múltiples formatos de imagen (JPEG, PNG, BMP, GIF, TIFF, WEBP)
- Detección automática de orientación
- Procesamiento en español
- Vista previa de imágenes antes del análisis

### 2. **API de Lenguaje**
Análisis de texto con Azure Language Service.
- Análisis de sentimientos
- Extracción de frases clave
- Detección de idioma
- Reconocimiento de entidades

### 3. **Chatbot Inteligente**
Asistente virtual especializado en servicios móviles y sistemas de llamadas.

## Chatbot - Asistente Virtual

### Descripción
El chatbot de VisionLigo es un asistente virtual impulsado por **Azure Bot Service** y **Azure AI**, especializado en brindar soporte sobre:
- **Servicios móviles**
- **Sistema de llamada por llamada**
- **Problemas técnicos con líneas móviles**
- **Configuración de dispositivos**
- **Consultas sobre operadores (Movistar, Claro, Entel, Bitel)**

### ¿Qué puede hacer el chatbot?

####  Sistema de Llamada por Llamada
- Explicar qué es y cómo funciona el sistema
- Guiar en la activación del servicio
- Informar sobre costos y tarifas
- Resolver problemas de configuración
- Listar operadores compatibles

####  Soporte Técnico Móvil
- Diagnosticar problemas de llamadas
- Ayudar con configuración de datos móviles
- Resolver problemas de señal y cobertura
- Guiar en activación de servicios (buzón de voz, roaming, etc.)
- Asistir con bloqueo de números y seguridad

#### Gestión de Cuenta
- Consultar saldo disponible
- Explicar cambios de plan
- Guiar en portabilidad numérica
- Ayudar con transferencias de saldo
- Solicitar duplicado de chip

#### Servicios Internacionales
- Activar y configurar roaming internacional
- Informar sobre tarifas internacionales
- Resolver problemas fuera del país

### Ejemplos de Preguntas que Puedes Hacer

**Saludos y Conversación:**
```
- Hola
- Buenos días / Buenas tardes / Buenas noches
- Gracias
- Adiós
```

**Sistema de Llamada por Llamada:**
```
- ¿Qué es el sistema de llamada por llamada?
- ¿Cómo activo el sistema de llamada por llamada?
- ¿Tiene costo adicional?
- ¿Puedo usarlo desde cualquier celular?
- ¿Qué operadores permiten este sistema?
- ¿Puedo hacer llamadas internacionales?
- ¿Qué hago si no funciona el sistema?
```

**Problemas con Llamadas:**
```
- ¿Por qué no puedo realizar llamadas desde mi celular?
- Mi llamada se corta constantemente, ¿qué hago?
- ¿Qué hago si mi llamada no se escucha bien?
- ¿Por qué mi celular dice solo llamadas de emergencia?
- ¿Qué hago si mi número marca ocupado sin estarlo?
```

**Gestión de Saldo y Datos:**
```
- ¿Cómo puedo saber si tengo saldo disponible?
- ¿Qué pasa si no tengo saldo?
- ¿Dónde puedo ver mi historial de llamadas?
- ¿Por qué mis datos se consumen rápido?
- ¿Cómo activo los datos móviles?
```

**Configuración y Servicios:**
```
- ¿Cómo activo el buzón de voz?
- ¿Qué significa fuera del área de cobertura?
- ¿Puedo mantener mi número si cambio de operador?
- ¿Cómo cambio mi plan de llamadas?
- ¿Cómo activo el servicio de llamadas ilimitadas?
```

**Roaming y Servicios Internacionales:**
```
- ¿Qué es el roaming internacional?
- ¿Cómo activo el roaming?
- ¿Puedo hacer llamadas internacionales?
```

**Seguridad:**
```
- ¿Qué hago si me roban el celular?
- ¿Puedo bloquear números desconocidos?
- ¿Cómo sé si mi IMEI está bloqueado?
```

**Soporte Técnico:**
```
- ¿Cómo reporto un problema con mi línea móvil?
- ¿Qué hago si mi línea aparece suspendida?
- ¿Por qué no recibo llamadas pero sí puedo hacerlas?
- ¿Cómo verifico el número de mi chip?
- ¿Cómo solicito duplicado de chip?
```

### Capacidades del Bot
- Respuestas en tiempo real
- Conocimiento especializado en servicios móviles
- Contexto conversacional (recuerda la conversación)
- Aprendizaje continuo
- Disponible 24/7
- Interfaz amigable y conversacional

##  Requisitos Previos

- Navegador web moderno (Chrome, brave)
- Conexión a internet
- Claves de API de Azure (ya configuradas en el proyecto)

##  Tecnologías Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Framework CSS:** Bootstrap 5.3.8
- **Fuentes:** Google Fonts (Inter)
- **Servicios Azure:**
  - Azure Computer Vision API (OCR)
  - Azure Language Service
  - Azure Bot Service

##  Estructura del Proyecto

```
visionLigo/
├── app/
│   ├── index.html              # Página principal
│   ├── vison.html              # Módulo de Visión por Computadora
│   ├── chatbot.html            # Módulo de Chatbot
│   ├── lenguaje.html           # Módulo de Lenguaje
│   ├── css/
│   │   └── styles.css          # Estilos personalizados
│   └── js/
│       ├── compuVision.js      # Lógica de OCR
│       ├── leguajeAPI.js       # Lógica de análisis de lenguaje
│       ├── config.js           # Configuración de APIs
│       └── configEjemplo.js    # Ejemplo de Configuración de APIs
└── README.md                   # Este archivo
```

##  Cómo Usar

### Instalación Local

1. **Clonar o descargar el proyecto:**
   ```bash
   git clone <url-del-repositorio>
   cd visionLigo
   ```

2. **Abrir con un servidor local:**
   
    Usando Live Server (VS Code):
   - Instala la extensión "Live Server" (Si no la tienes)
   - Click derecho en `index.html` → "Open with Live Server"

3. **Acceder a la aplicación:**
   ```
   http://localhost:8000
   ```

### Uso de Cada Módulo

#### Visión por Computadora (OCR)
1. Navega a la sección "Visión por Computadora"
2. Haz clic en "Seleccionar Imagen" y elige una imagen con texto
3. Verás una vista previa de la imagen
4. Haz clic en "Analizar Texto"
5. El texto extraído aparecerá en el área de resultados

**Nota:** La imagen debe contener texto legible y estar en formato compatible.

#### Chatbot
1. Navega a la sección "Chatbot"
2. Escribe tu pregunta en el cuadro de chat
3. El bot responderá en tiempo real
4. Puedes hacer preguntas de seguimiento para más detalles

**Consejos:**
- Sé específico en tus preguntas
- Usa frases completas
- El bot entiende lenguaje natural
- Puedes preguntar sobre cualquier tema relacionado con servicios móviles

#### API de Lenguaje
1. Navega a la sección "API de Lenguaje"
2. Ingresa o pega el texto que deseas analizar
3. Selecciona el tipo de análisis (sentimiento, entidades, frases clave)
4. Haz clic en "Analizar"
5. Revisa los resultados del análisis

## Configuración de APIs

El ejemplo de como se configuran las claves de API se encuentra en el archivo `config.js`. Si necesitas usar tus propias claves:

### Computer Vision API
Edita `app/js/config.js`:
```javascript
const CONFIG = {
  computerVision: {
    endpoint: "TU_ENDPOINT_COMPUTERVISION_AQUI",
    key: "TU_CLAVE_COMPUTERVISION_AQUI"
  },
  language: {
    endpoint: "TU_ENDPOINT_LANGUAGE_AQUI",
    key: "TU_CLAVE_LANGUAGE_AQUI"
  }
};
```

### Bot Service
Edita `app/chatbot.html`:
```html
<div class="col-lg-8">
  <div class="feature-box">
    <h3>Asistente Virtual</h3>
    <p>Conversa con nuestro asistente virtual sobre servicios móviles y el sistema de llamadas impulsado por IA.</p>
    <div class="chatbot-container">
      <iframe src='https://webchat.botframework.com/embed/chatBotAzure1508063-bot?s=TU_KEY_AQUI'> 
      </iframe>
    </div>
  </div>
</div>
```


## Personalización

### Cambiar Colores
Edita `app/css/styles.css` y modifica las variables CSS:
```css
:root {
  --primary-color: #tu-color;
  --secondary-color: #tu-color;
}
```

### Agregar Nuevas Funcionalidades
1. Crea un nuevo archivo HTML en `app/`
2. Sigue la estructura de las páginas existentes
3. Agrega el enlace en `index.html`

## Solución de Problemas

### El OCR no funciona
- Verifica que la imagen tenga texto visible
- Asegúrate de tener conexión a internet
- Revisa la consola del navegador para errores

### El chatbot no responde
- Verifica tu conexión a internet
- Recarga la página
- Asegúrate de que el iframe se haya cargado completamente