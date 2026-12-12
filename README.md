# Conect4 · conect4.com.mx

Sitio en Astro. Parte de La Colmena de Alveus Capital.

## Desarrollo
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # genera dist/

## Páginas
- `/` inicio
- `/herramientas/circulo-de-4` Mapa de tu Círculo de 4 (todo corre en el navegador)
- `/herramientas/compatibilidad` Compatibilidad numerológica (camino de vida)
- `/privacidad` aviso de privacidad (BORRADOR, requiere revisión legal)

## Pendientes antes de lanzar
- Conectar el formulario de correo (`#lead` en circulo-de-4) a MailerLite/Brevo.
- Enlaces y precios de Hotmart en `src/pages/index.astro` (arreglo `cursos`).
- Datos del responsable en el aviso de privacidad.

## Publicar en Vercel y conectar el dominio de Hostinger
1. En vercel.com: Add New > Project > importa este repositorio (Vercel detecta Astro solo).
2. En el proyecto: Settings > Domains > agrega `conect4.com.mx` y `www.conect4.com.mx`.
3. Vercel muestra los registros DNS que necesita. En hpanel.hostinger.com > Dominios > conect4.com.mx > DNS:
   crea o reemplaza el registro A de `@` y el CNAME de `www` con los valores exactos que muestra Vercel.
4. Espera a que Vercel marque el dominio como válido (minutos a unas horas). El certificado HTTPS se genera solo.
