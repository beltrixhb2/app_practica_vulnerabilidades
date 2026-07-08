# Entrenador de Vulnerabilidades de Código

Aplicación web para practicar la **identificación de vulnerabilidades** en fragmentos de código **C/C++ y Java**. Se muestra un fragmento vulnerable y debes indicar de qué vulnerabilidad se trata, buscándola por nombre o por CWE. La aplicación confirma si es correcto, pero **no revela la solución**.

Es totalmente **estática** (HTML + JavaScript): no necesita servidor ni conexión a internet. El progreso se guarda en el navegador (`localStorage`).

## Uso

1. Abre `index.html` en el navegador (o visita la URL donde esté alojada).
2. Lee el fragmento de código.
3. Busca la vulnerabilidad por nombre o CWE (por ejemplo `buffer`, `SQL`, `CWE-89`, `format string`) y selecciónala.
4. Pulsa **Comprobar**. Si aciertas, avanzas; si fallas, puedes reintentar o **Saltar**.

**Modos:** nuevas y falladas, solo falladas, no acertadas aún, todas (aleatorio). También se puede filtrar por lenguaje.

## Contenido

- **123 ejercicios** (56 en C/C++, 67 en Java).
- **39 tipos** de vulnerabilidad (desbordamientos de búfer y de entero, format string, use-after-free, condiciones de carrera, inyección SQL / de comandos / de código, XSS, path traversal, XXE, deserialización insegura, SSRF, CSRF, IDOR, redirección abierta, criptografía débil, aleatoriedad predecible, credenciales embebidas, manejo inseguro de errores, y más).

## Estructura

```
index.html   Interfaz y lógica de la aplicación
data.js      Catálogo de vulnerabilidades y banco de ejercicios
```

## Despliegue

Al ser estática, se puede alojar en cualquier proveedor de hosting estático:

- **GitHub Pages:** sube los archivos a un repositorio y actívalo en *Settings → Pages*.
- **Netlify / Cloudflare Pages / Vercel:** arrastra la carpeta o conecta el repositorio.
- **Local:** abre `index.html` directamente.

## Privacidad

No se envía ningún dato a ningún servidor. Las respuestas y el progreso se almacenan únicamente en el navegador de cada usuario.

## Licencia

Uso educativo.
