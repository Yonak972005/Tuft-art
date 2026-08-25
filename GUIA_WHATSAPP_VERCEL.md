# Guía: obtener datos de WhatsApp Cloud API

Esta guía explica cómo obtener desde Meta los datos necesarios para que el formulario de cotización envíe mensajes e imágenes a WhatsApp.

## Datos necesarios

Se deben obtener estos dos datos:

- **Phone Number ID**: identificador interno del número de WhatsApp en Meta. No es el número telefónico.
- **Access Token**: token secreto para autorizar el envío mediante WhatsApp Cloud API.

## 1. Entrar a Meta for Developers

1. Ingresa a [Meta for Developers](https://developers.facebook.com/).
2. Inicia sesión con la cuenta administradora del negocio.
3. Selecciona la aplicación que tiene configurado WhatsApp.
4. En el menú lateral, entra a **WhatsApp → API Setup**.

Si todavía no existe una aplicación, crea una aplicación de tipo **Business** y agrega el producto **WhatsApp**.

## 2. Obtener el Phone Number ID

1. Dentro de **WhatsApp → API Setup**, busca la sección **From**.
2. Ubica el número de WhatsApp conectado.
3. Copia el valor llamado **Phone number ID**.
4. Copia ese valor y guárdalo como **Phone Number ID**.

No se debe usar el número visible del teléfono en esta variable.

## 3. Crear un token permanente

El token temporal de **API Setup** sirve para pruebas, pero puede caducar. Para producción se recomienda crear un token permanente o de larga duración:

1. Entra a [Business Settings](https://business.facebook.com/settings/).
2. Ve a **Users → System Users**.
3. Crea un usuario del sistema con rol de administrador o usa uno existente.
4. Selecciona **Add Assets** y asigna el portafolio o cuenta de WhatsApp correspondiente.
5. Otorga permisos de administración necesarios sobre el activo de WhatsApp.
6. Pulsa **Generate New Token**.
7. Selecciona la aplicación usada para WhatsApp.
8. Activa al menos el permiso `whatsapp_business_messaging`.
9. Genera y copia el token una sola vez.

El token es confidencial. No debe enviarse por WhatsApp, correo sin protección, capturas de pantalla ni subirse a GitHub.

## Recomendaciones de seguridad

Si el token se expone accidentalmente, revócalo inmediatamente desde Meta y genera uno nuevo. El **Phone Number ID** no es secreto, pero el **Access Token** sí lo es.
