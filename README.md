# ModaShop — Tienda en línea

Tienda en línea de calzado y cuidado personal hecha como aplicación de una sola página (SPA) con JavaScript, sin frameworks.

> **Nota:** es un prototipo de frontend. Los datos (usuarios, carrito, pedidos) se guardan en `localStorage` para simular la persistencia sin un backend. En un sistema real esa información viviría en una base de datos detrás de una API con autenticación.

## Funcionalidades

**Para clientes**
- Catálogo por categorías: calzado, cuidado personal y ofertas
- Carrito de compras y lista de favoritos
- Registro e inicio de sesión
- Compra por pasos con validación de formularios de envío y pago
- Autocompletado de ciudad y colonias a partir del código postal (API de SEPOMEX)

**Panel administrativo (por roles)**
- Dashboard
- Gestión de usuarios
- Gestión de pedidos y sus estados
- Seguimiento de envíos (paquetería y número de guía)

## Seguridad

- Las contraseñas se guardan cifradas con **SHA-256 y una sal aleatoria** por usuario (Web Crypto API)
- El inicio de sesión muestra el mismo mensaje cuando falla el correo o la contraseña, para no revelar qué cuentas existen
- No se guardan datos de tarjeta

## Tecnologías

- HTML5, CSS3 y JavaScript
- Web Crypto API
- `localStorage`

## Cómo verlo

Abre `index.html` en el navegador. Usuarios de prueba:

| Rol | Correo | Contraseña |
|---|---|---|
| Administrador | admin@modashop.com | admin123 |
| Encargado de envíos | envios@modashop.com | envios123 |

## Autor

**Francisco Israel Espinosa Trejo** — [github.com/Franciscoespinosa22](https://github.com/Franciscoespinosa22)
