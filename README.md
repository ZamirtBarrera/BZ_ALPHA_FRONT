# BZ ALPHA — Trading Dashboard

Dashboard FinTech estilo *Bloomberg Terminal Meets Cyberpunk* para visualizar el rendimiento del bot de trading de alta frecuencia.

## Stack

- **React + Vite** (JavaScript)
- **Tailwind CSS** (estilos)
- **Lucide React** (iconos)
- **Recharts** (gráficos)

## Comandos de ejecución

Desde la raíz del proyecto (`BZ_ALPHA_FRONT`):

```bash
# 1. Entrar a la carpeta del proyecto
cd BZ_ALPHA_FRONT

# 2. Instalar dependencias (si aún no lo has hecho)
npm install

# 3. Tailwind, lucide-react y recharts ya están en package.json;
#    con npm install se instalan todas. Para añadirlos manualmente:
#    npm install lucide-react recharts
#    npm install -D tailwindcss @tailwindcss/vite

# 4. Servidor de desarrollo
npm run dev
```

Abre **http://localhost:5173/** en el navegador.

## Build para producción

```bash
npm run build
npm run preview
```

## Estructura relevante

- `src/data/mockData.js` — Datos mock del backend (capital, ROI, activos elite, log).
- `src/App.jsx` — Dashboard: Header, KPIs, curva de equity, Elite Squad, System Log.
