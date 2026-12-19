# Acceso desde tu celular

## Solución para ver el sitio web desde tu móvil

### Opción 1: Usar la IP de tu computadora (Recomendado)

1. **Obtener la IP de tu computadora**:
   - Windows: Abre Command Prompt y ejecuta:
     ```
     ipconfig
     ```
   - Busca "IPv4 Address" bajo tu conexión Wi-Fi (ej: `192.168.1.100`)

2. **Abrir el sitio en tu celular**:
   - En tu móvil, abre el navegador (Chrome, Safari, etc.)
   - Navega a: `http://[TU_IP]:8001/cafeteria/`
   - Ejemplo: `http://192.168.1.100:8001/cafeteria/`

3. **Conectar a la misma red Wi-Fi**:
   - Asegúrate de que tu celular y tu computadora estén en la misma red Wi-Fi

### Opción 2: Compartir vía enlace (sin necesidad de red local)

Si deseas compartir el sitio con otras personas fuera de tu red:

1. **Para compartir localmente** (solo en tu red):
   ```
   http://localhost:8001/cafeteria/  (solo funciona en esa computadora)
   ```

2. **Para acceder desde cualquier lugar**:
   - Sube el sitio a un servicio de hosting gratuito como:
     - GitHub Pages
     - Netlify
     - Vercel
     - GitHub Pages (gratuito)

## Verificación final

He corregido las imágenes rotas:
- ✓ Pain au Chocolat: `photo-1554118811-1e0d58224f24` (ahora funciona)
- ✓ Scones de Arándanos: `photo-1567306226416-28f0efdc88ce` (ahora funciona)

El sitio está funcionando correctamente en: `http://127.0.0.1:8001/cafeteria/`

## Si la IP local no funciona

Asegúrate de que tu firewall no esté bloqueando el puerto 8001:
1. Busca "Firewall" en el menú de inicio de Windows
2. Ve a "Configuración avanzada"
3. Crea una regla de salida para el puerto 8001