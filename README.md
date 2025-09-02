# 🕐 Reloj PWA

Una aplicación web progresiva (PWA) que muestra un reloj digital elegante con fecha actual, construida con React, TailwindCSS y funcionalidades PWA.

## ✨ Características

- **Reloj Digital en Tiempo Real**: Muestra horas, minutos y segundos con formato 12 horas (AM/PM)
- **Fecha Actual**: Muestra la fecha completa en español mexicano
- **Diseño Responsivo**: Se adapta a diferentes tamaños de pantalla
- **PWA Completa**: Instalable en dispositivos móviles y de escritorio
- **Interfaz Moderna**: Diseño minimalista con efectos de transparencia y desenfoque
- **Fuentes Personalizadas**: Utiliza fuentes Pixelify Sans y Poppins para mejor legibilidad

## 🚀 Tecnologías Utilizadas

- **React 19.1.1** - Biblioteca de interfaz de usuario
- **Vite 7.1.2** - Herramienta de construcción y desarrollo
- **TailwindCSS 4.1.12** - Framework de CSS utilitario
- **Vite PWA Plugin** - Configuración automática de PWA
- **Service Workers** - Funcionalidad offline y caching

## 📱 Funcionalidades PWA

- ✅ Instalable en dispositivos móviles y de escritorio
- ✅ Funciona offline
- ✅ Iconos adaptativos para diferentes plataformas
- ✅ Pantalla de inicio personalizada
- ✅ Colores de tema personalizados
- ✅ Capturas de pantalla para tiendas de aplicaciones

## 🛠️ Instalación y Desarrollo

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd Reloj_PWA
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Vista previa de la construcción**
   ```bash
   npm run preview
   ```

## 📁 Estructura del Proyecto

```
Reloj_PWA/
├── src/
│   ├── components/
│   │   ├── background.jsx      # Componente de fondo con imagen
│   │   └── clock.jsx           # Componente principal del reloj
│   ├── utils/
│   │   └── numberTime.jsx      # Utilidad para los caracteres de tiempo
│   ├── App.jsx                 # Componente principal de la aplicación
│   ├── main.jsx                # Punto de entrada de la aplicación
│   └── style.css               # Estilos globales
├── public/
│   ├── icons/                  # Iconos para diferentes plataformas
│   │   ├── Android/            # Iconos específicos para Android
│   │   └── iOS/                # Iconos específicos para iOS
│   └── screenshots/            # Capturas de pantalla para PWA
├── vite.config.js              # Configuración de Vite y PWA
└── package.json                # Dependencias y scripts del proyecto
```

## 🔧 Configuración

### Configuración de PWA

El proyecto está configurado como PWA a través de `vite.config.js` con:

- **Nombre**: "Reloj en una PWA"
- **Descripción**: "Reloj hecho en React + TailwindCSS en un proyecto PWA"
- **Idioma**: Español mexicano (es-MX)
- **Colores**: Tema oscuro (#04040e)
- **Modo de visualización**: Standalone (como aplicación nativa)

### Iconos y Assets

- **Android**: Múltiples resoluciones (48x48 a 192x192)
- **iOS**: Iconos adaptativos para diferentes dispositivos
- **Capturas de pantalla**: Para móvil y escritorio

## 🎨 Componentes

### Clock Component
- Muestra el tiempo actual en formato digital
- Actualiza cada 10 milisegundos para mayor precisión
- Formato 12 horas con indicador AM/PM
- Fecha completa en español mexicano

### Background Component
- Imagen de fondo con efecto de desenfoque
- No seleccionable para mejor UX
- Responsive y adaptable

### NumberTime Utility
- Maneja tanto números como texto (para AM/PM)
- Estilos consistentes con el diseño general

## 📱 Uso como PWA

1. **Instalación en Móvil**:
   - Abrir la aplicación en Chrome/Safari
   - Tocar "Agregar a pantalla de inicio"
   - La app se instalará como una aplicación nativa

2. **Instalación en Escritorio**:
   - Abrir en Chrome/Edge
   - Hacer clic en el icono de instalación en la barra de direcciones
   - La app se instalará en el escritorio

## 🚀 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo con hot reload
- `npm run build` - Construcción optimizada para producción
- `npm run preview` - Vista previa de la construcción

## 🌐 Compatibilidad

- **Navegadores**: Chrome, Firefox, Safari, Edge (versiones modernas)
- **Dispositivos**: Móviles, tablets, escritorio
- **Sistemas Operativos**: Android, iOS, Windows, macOS, Linux

## 📸 Capturas de Pantalla

El proyecto incluye capturas de pantalla para diferentes formatos:
- **Móvil**: 347x716 px
- **Escritorio**: 1802x829 px

## 🍵 Programador
- **Angel_Sg** - Desarrollador Junior

**Nota**: Esta es una PWA funcional que puede ser instalada en dispositivos móviles y de escritorio, proporcionando una experiencia similar a una aplicación nativa.