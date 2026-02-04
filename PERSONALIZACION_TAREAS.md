# PERSONALIZACIÓN - LISTA DE TAREAS

Este archivo contiene las tareas específicas que debes realizar para personalizar completamente tu portafolio.

---

## ✏️ TAREAS DE PERSONALIZACIÓN

### 1️⃣ ACTUALIZAR ENLACES SOCIALES

**Archivo:** `src/app/about/page.tsx`

**Líneas a modificar:**
- Línea ~155: GitHub
- Línea ~156: LinkedIn
- Línea ~157: X/Twitter
- Línea ~160: Email de contacto

**Cambios actuales:**
```typescript
<SocialLink href="https://github.com" icon={GitHubIcon}>
<SocialLink href="https://linkedin.com" icon={LinkedInIcon}>
<SocialLink href="https://x.com" icon={XIcon}>
<SocialLink href="mailto:robenson@example.com" icon={MailIcon}>
```

**Cómo cambiar:**
1. Abre el archivo `src/app/about/page.tsx`
2. Reemplaza las URLs con tus enlaces reales
3. Ejemplo:
```typescript
<SocialLink href="https://github.com/robenson" icon={GitHubIcon}>
<SocialLink href="https://linkedin.com/in/robenson-louissaint" icon={LinkedInIcon}>
<SocialLink href="https://x.com/robenson_dev" icon={XIcon}>
<SocialLink href="mailto:robenson@tudominio.com" icon={MailIcon}>
```

---

### 2️⃣ ACTUALIZAR EMAIL EN NEWSLETTER

**Archivo:** `src/app/page.tsx`

**Línea:** ~145 en la función Newsletter()

**Cambio actual:**
```tsx
<form action="/thank-you" className="...">
```

**Cómo cambiar:**
- Si usas Mailchimp: Cambia la URL de acción
- Si usas Substack: Integra su API
- Si usas Sendgrid: Implementa el backend

Ejemplo con Mailchimp:
```tsx
<form action="https://tudominio.us10.list-manage.com/subscribe/post?u=..." method="POST">
```

---

### 3️⃣ ACTUALIZAR INFORMACIÓN DE CONTACTO

**Archivos a revisar:**
- `src/app/about/page.tsx` (Email principal)
- `src/app/page.tsx` (Newsletter)
- `src/components/Footer.tsx` (Si existe email en footer)

**Busca y reemplaza:**
- `robenson@example.com` → Tu email real

---

### 4️⃣ PERSONALIZAR REDES SOCIALES

**Archivo:** `src/app/about/page.tsx`

Reemplaza estas URLs con las tuyas:

| Red Social | URL Actual | Tu URL |
|-----------|-----------|--------|
| GitHub | `https://github.com` | `https://github.com/[tu-username]` |
| LinkedIn | `https://linkedin.com` | `https://linkedin.com/in/[tu-perfil]` |
| X/Twitter | `https://x.com` | `https://x.com/[tu-handle]` |
| Instagram | No disponible | Agrega si lo necesitas |

---

### 5️⃣ CONFIGURAR VARIABLES DE ENTORNO

**Crear archivo:** `.env.local` en la raíz del proyecto

**Contenido:**
```
NEXT_PUBLIC_SITE_URL=https://robenson-louissaint.com
```

O durante desarrollo:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3001
```

**Cómo crear:**
1. En VS Code, Click derecho en la carpeta raíz
2. "New File"
3. Nombre: `.env.local`
4. Pega el contenido arriba

---

### 6️⃣ AGREGAR MÁS PROYECTOS

**Archivo:** `src/app/projects/page.tsx`

**Ubicación:** Línea ~10-35 (array `projects`)

**Estructura de cada proyecto:**
```typescript
{
  name: 'Nombre del Proyecto',
  description:
    'Descripción corta pero impactante del proyecto.',
  link: { href: 'https://github.com/...', label: 'github.com' },
  logo: logoAnimaginary,  // Usa un logo existente o crea uno nuevo
},
```

**Pasos:**
1. Abre `src/app/projects/page.tsx`
2. Localiza el array `projects`
3. Agrega nuevos proyectos
4. Usa logos existentes o agrega nuevo SVG en `src/images/logos/`

---

### 7️⃣ ESCRIBIR PRIMER ARTÍCULO

**Crear archivo:** `src/app/articles/primer-articulo/page.mdx`

**Estructura:**
```mdx
---
title: 'Título de tu Artículo'
description: 'Descripción corta para el preview'
author: 'Robenson Louissaint'
date: '2026-02-03'
---

# Título del Artículo

Aquí va tu contenido en Markdown...

## Sección 2

Más contenido...

```

**Ejemplo sobre Ciberseguridad:**
```mdx
---
title: 'Introducción a Análisis de Vulnerabilidades'
description: 'Guía práctica para identificar brechas de seguridad'
author: 'Robenson Louissaint'
date: '2026-02-03'
---

# Análisis de Vulnerabilidades Web

En este artículo exploraremos...
```

---

### 8️⃣ ACTUALIZAR INFORMACIÓN DE CONTACTO EN FOOTER

**Archivo:** `src/components/Footer.tsx`

**Busca:** Email o contacto en el footer

**Reemplaza:** Con tus datos

---

### 9️⃣ OPTIMIZAR PARA SEO

**Archivo:** `src/app/layout.tsx`

**Verifica que esté correcto:**
```typescript
export const metadata: Metadata = {
  title: {
    template: '%s - Robenson Louissaint',
    default:
      'Robenson Louissaint - Ingeniero en Informática Mención Ciberseguridad',
  },
  description:
    'Soy Robenson Louissaint, estudiante de Ingeniería en Informática Mención Ciberseguridad en IPP...',
}
```

**Si necesitas cambios:**
- Actualiza el `title` template
- Actualiza la `description`
- Agrega `keywords` si es necesario

---

### 🔟 AGREGAR FOTO DE PERFIL ALTERNATIVA

**Ubicación:** `src/images/`

Tienes estas opciones:
- `portrait.jpg` (Ya existe) ✅
- `portrait1.jpg` (Ya existe) ✅
- Agregar más si lo deseas

**Para usar una diferente:**

En `src/app/about/page.tsx`:
```typescript
// Cambio actual:
import portraitImage from '@/images/portrait.jpg'

// Cambio a:
import portraitImage from '@/images/portrait1.jpg'  // O la que prefieras
```

---

## 📝 CHECKLIST DE PERSONALIZACIÓN

Marca estas casillas cuando completes cada tarea:

```
REDES SOCIALES Y CONTACTO:
☐ GitHub URL actualizada
☐ LinkedIn URL actualizada
☐ X/Twitter URL actualizada
☐ Email de contacto actualizado
☐ Newsletter email configurada

CONTENIDO:
☐ Primer artículo publicado
☐ Proyectos adicionales agregados
☐ Descripción en About personalizada
☐ Foto de perfil seleccionada

CONFIGURACIÓN:
☐ .env.local creado
☐ NEXT_PUBLIC_SITE_URL configurado
☐ Metadatos SEO optimizados
☐ Footer actualizado

VERIFICACIÓN:
☐ Sitio funciona en http://localhost:3001
☐ Links funcionar correctamente
☐ Responsive design verified
☐ Dark mode funciona
☐ Build sin errores (npm run build)
```

---

## 🔄 ORDEN RECOMENDADO

1. **Primero:** Actualizar enlaces sociales y email (10 min)
2. **Segundo:** Crear archivo .env.local (2 min)
3. **Tercero:** Escribir primer artículo (30 min)
4. **Cuarto:** Agregar 2-3 proyectos (20 min)
5. **Quinto:** Revisar SEO y metadata (10 min)
6. **Sexto:** Probar completamente (15 min)

**Tiempo total estimado:** ~90 minutos

---

## 🧪 PRUEBAS DESPUÉS DE PERSONALIZAR

Ejecuta estas pruebas:

```bash
# 1. Limpiar caché
Remove-Item -Path ".next" -Recurse -Force

# 2. Ejecutar dev
npm run dev

# 3. Verificar:
# - Homepage se carga correctamente
# - Navegación funciona
# - Links sociales van a sitios reales
# - Newsletter form funciona
# - Dark mode se activa

# 4. Hacer build
npm run build

# 5. Probar en navegadores:
# - Chrome
# - Firefox
# - Safari (si tienes Mac)
# - Mobile (DevTools F12 > Toggle device toolbar)
```

---

## 💾 GUARDAR CAMBIOS

Importante: Los cambios se guardan automáticamente en VS Code si tienes
"Auto Save" habilitado. Puedes verificar en:

`File > Auto Save`

Si cambias, el navegador actualiza automáticamente en segundos.

---

## 🚨 PROBLEMAS COMUNES

**Problema:** Mi sitio no actualiza después de cambios
**Solución:** 
- Guarda el archivo (Ctrl+S)
- Espera 5 segundos
- Recarga el navegador (F5 o Ctrl+R)

**Problema:** El build falla después de cambios
**Solución:**
- Revisa la consola para ver el error
- Asegúrate de cerrar tags JSX correctamente
- Busca "undefined" u "import" no definidos

**Problema:** Las imágenes no se ven
**Solución:**
- Las imágenes deben estar en `/src/images/`
- Verifica el nombre exacto (mayúsculas/minúsculas)
- Usa `import` en lugar de strings

---

## 📚 RECURSOS ÚTILES

### Para Escribir Artículos MDX
- [MDX Syntax Guide](https://mdxjs.com)
- [Markdown Cheatsheet](https://github.com/adam-p/markdown-here/wiki/Markdown-Cheatsheet)

### Para Agregar Logos
- [SVG Repo](https://www.svgrepo.com)
- [Feather Icons](https://feathericons.com)
- [Font Awesome](https://fontawesome.com)

### Para Fotos Profesionales
- [Pexels](https://www.pexels.com)
- [Unsplash](https://unsplash.com)
- [Pixabay](https://pixabay.com)

---

## ✅ PRÓXIMO PASO

Una vez completes toda la personalización:

1. **Prueba completamente** el sitio
2. **Haz build para producción:** `npm run build`
3. **Considera publicar:**
   - **Vercel** (recomendado, gratis)
   - **Netlify** (alternativa)
   - **Tu servidor** (si tienes uno)

---

**Última Actualización:** Febrero 3, 2026

¡Buen suerte con tu portafolio! 🚀
