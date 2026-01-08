# 🛡️ ThreatHunter - Cyber Threat Intelligence Platform

Plataforma avanzada de detección y análisis de amenazas cibernéticas con dashboard interactivo, herramientas de seguridad y monitorización en tiempo real.

![ThreatHunter](https://img.shields.io/badge/React-18.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0-purple) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

## 🚀 Deploy RÁPIDO a Vercel

### Opción 1: GitHub + Vercel (Recomendada)

```bash
# 1. Sube a GitHub
git init
git add .
git commit -m "Initial commit: ThreatHunter Platform"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/threathunter.git
git push -u origin main

# 2. Ve a vercel.com
# - Click "New Project"
# - Importa tu repo
# - Click "Deploy"
# ¡Listo en 30 segundos!
```

### Opción 2: Vercel CLI (Más rápido)

```bash
# Instala Vercel CLI
npm i -g vercel

# Deploy directo
vercel

# Sigue el wizard:
# - Link to project? NO
# - Project name? threathunter
# - Deploy? YES
```

## 💻 Desarrollo Local

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo
npm run dev

# 3. Abrir http://localhost:5173
```

## 📦 Build para Producción

```bash
npm run build
npm run preview
```

## ✨ Features

### Dashboard Interactivo
- 📊 **Métricas en tiempo real**: Amenazas detectadas, bloqueadas, tasa de detección
- 🌍 **Mapa global**: Visualización geográfica de origen de amenazas
- 📈 **Gráficos avanzados**: Timeline, distribución, vectores de ataque
- 🔴 **Live Feed**: Logs en tiempo real con actualización automática
- 🎯 **Dominios sospechosos**: Tabla expandible con detalles completos

### 🛠️ Herramientas de Seguridad (8)
1. **WHOIS Lookup** - Info de registro de dominios
2. **DNS Checker** - Resolución de DNS records
3. **SSL Verifier** - Validación de certificados
4. **Port Scanner** - Escaneo de puertos abiertos
5. **RDAP Query** - Consultas RDAP protocol
6. **IP Geolocation** - Ubicación geográfica de IPs
7. **Hash Checker** - Verificación MD5/SHA256
8. **URL Tools** - Encoder/Decoder de URLs

### 📚 Documentación Completa
- **API Docs** - Endpoints y ejemplos de integración
- **Docs** - Getting Started, Best Practices, Integration Guide
- **FAQ** - Preguntas frecuentes

### 🔐 Sistema de Autenticación (UI)
- Modales de Login/Signup
- Diseño moderno y fluido

## 🛠️ Tech Stack

- **React 18** - Framework UI
- **Vite 5** - Build tool ultra-rápido
- **Tailwind CSS 3** - Utility-first CSS
- **Recharts 2** - Visualizaciones de datos
- **Lucide React** - Iconos modernos

## 📁 Estructura del Proyecto

```
threathunter/
├── src/
│   ├── App.jsx          # Componente principal (todo en uno)
│   ├── main.jsx         # Entry point
│   └── index.css        # Tailwind + estilos globales
├── public/              # Assets estáticos
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Configuración Vite
├── tailwind.config.js   # Configuración Tailwind
├── postcss.config.js    # PostCSS config
└── .gitignore           # Git ignore rules
```

## 🎨 Personalización

Todo el código está en `src/App.jsx`. Es un componente único bien organizado con:

- **Componentes**: TopNavigation, ToolsSidebar, MetricCard, DomainRow, etc.
- **Mock Data**: Datos de ejemplo fáciles de reemplazar
- **Estilos**: Tailwind classes inline
- **Estado**: React hooks (useState, useEffect, useMemo)

### Cambiar Colores

Busca en `src/App.jsx`:
- `from-red-500 to-orange-500` → Gradientes principales
- `bg-zinc-900` → Fondos oscuros
- `text-zinc-500` → Textos secundarios

### Conectar con API Real

Reemplaza los `mockResults` en `ToolModal` con llamadas reales:

```javascript
const handleRun = async () => {
  const response = await fetch(`/api/whois/${input}`);
  const data = await response.json();
  setResult(data);
};
```

## 🌐 Variables de Entorno

Si necesitas API keys, crea `.env`:

```env
VITE_API_KEY=tu_api_key_aqui
VITE_API_URL=https://api.tuservicio.com
```

Accede con: `import.meta.env.VITE_API_KEY`

## 🐛 Troubleshooting

### Error: Cannot find module 'recharts'
```bash
npm install recharts lucide-react
```

### Error: PostCSS plugin tailwindcss requires PostCSS 8
```bash
npm install -D tailwindcss@latest postcss@latest autoprefixer@latest
```

### Build falla en Vercel
- Verifica que `package.json` tenga todas las dependencias
- Asegúrate que no hay errores en consola local

## 📝 TODO / Mejoras Futuras

- [ ] Conectar con APIs reales (VirusTotal, AbuseIPDB, etc.)
- [ ] Sistema de autenticación funcional (Firebase/Auth0)
- [ ] Base de datos para persistir amenazas
- [ ] Notificaciones push en tiempo real
- [ ] Exportación de reportes en PDF
- [ ] Dashboard personalizable por usuario
- [ ] Integración con SIEM (Splunk, ELK)
- [ ] Machine Learning para detección de anomalías

## 📄 License

MIT License - Proyecto de portfolio

---

**Desarrollado por Antonio** 🚀

**Demo Live:** Una vez deployado, tu URL será: `https://threathunter.vercel.app`

¿Preguntas? Abre un issue en GitHub.
