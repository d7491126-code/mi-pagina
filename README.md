# Sistema de reservas para barberías

## 1. Bienvenido

Gracias por adquirir el sistema de reservas para barberías.

Este proyecto incluye una página web pública para que los clientes conozcan el negocio y soliciten citas, además de un panel administrativo desde el que el propietario puede gestionar la información de su barbería y sus reservas.

Esta documentación explica cómo preparar, configurar, publicar y comenzar a utilizar el sistema adquirido.

## 2. ¿Qué incluye el proyecto?

Dentro de la carpeta encontrarás los siguientes archivos:

| Archivo | Descripción |
|---|---|
| `index.html` | Página web pública de la barbería. Es la página que visitarán los clientes. |
| `panel-admin.html` | Panel privado para administrar la información del negocio y gestionar las reservas. |
| `firebase-config.js` | Archivo de conexión con el proyecto de Firebase. |
| `cloudinary-config.js` | Archivo de configuración para la carga de imágenes mediante Cloudinary. |
| `firestore.rules` | Reglas que controlan los permisos y el acceso a la base de datos de Firestore. |

## 3. Servicios necesarios

Para poner el sistema en funcionamiento necesitarás preparar estos servicios:

- **Firebase Authentication:** permite que el administrador inicie sesión en el panel.
- **Cloud Firestore:** almacena la información del negocio, la configuración y las reservas.
- **Cloudinary:** permite almacenar las imágenes que se cargan desde el panel administrativo.
- **Netlify o un hosting estático equivalente:** permite publicar la página web y el panel en internet.

Cada servicio debe configurarse con una cuenta propia. Sus condiciones, límites y posibles costos dependen del proveedor y del plan contratado.

## 4. Configuración inicial

Antes de publicar el sistema, realiza la configuración que se indica a continuación.

### Paso 1. Preparar Firebase

1. Entra a [Firebase Console](https://console.firebase.google.com/) y crea un proyecto para la barbería.
2. Agrega una aplicación web y conserva los datos de configuración que proporciona Firebase.
3. Activa **Cloud Firestore** y crea la base de datos.
4. En Authentication, activa el proveedor **Correo electrónico/Contraseña**.
5. Crea el usuario que utilizará el propietario o administrador para entrar al panel.
6. Copia el UID del usuario creado.
7. En Firestore, crea la colección `admins` y un documento cuyo ID sea exactamente ese UID.
8. Dentro del documento agrega el campo `activo`, de tipo booleano, con el valor `true`.

**Importante:** crear el usuario en Authentication no es suficiente para habilitar el acceso al panel. También debe existir su documento de autorización en `admins/{uid}`.

### Paso 2. Configurar la conexión con Firebase

Abre el archivo `firebase-config.js` y sustituye los datos de configuración existentes por los correspondientes al proyecto Firebase que preparaste.

Verifica que todos los valores pertenezcan al mismo proyecto:

- `apiKey`
- `authDomain`
- `projectId`
- `storageBucket`
- `messagingSenderId`
- `appId`

Guarda los cambios.

### Paso 3. Configurar las reglas de Firestore

1. Abre el archivo `firestore.rules`.
2. Copia todo su contenido.
3. En Firebase Console, entra a **Firestore Database → Rules**.
4. Pega las reglas y publícalas.

Estas reglas son necesarias para el funcionamiento del sistema. No publiques el sitio utilizando reglas abiertas de prueba.

### Paso 4. Configurar Cloudinary

1. Entra a [Cloudinary](https://cloudinary.com/) y crea o utiliza una cuenta.
2. Identifica el nombre de tu nube (*Cloud name*).
3. Crea un **upload preset unsigned** y configura sus restricciones desde la plataforma.
4. Abre `cloudinary-config.js` y coloca los valores correspondientes:
   - `cloudName`
   - `uploadPreset`
   - `folder`

Utiliza una carpeta destinada a esta barbería.

**Importante:** nunca coloques el API Secret de Cloudinary en los archivos del proyecto ni en el código del navegador.

### Paso 5. Publicar el sitio web

1. Mantén juntos los archivos del proyecto dentro de su carpeta.
2. Publica la carpeta que contiene `index.html` en Netlify o en otro servicio de hosting estático compatible.
3. Comprueba que la página pública cargue correctamente.
4. Accede a `panel-admin.html` desde el mismo sitio publicado para abrir el panel administrativo.

Para realizar las pruebas, utiliza una dirección local mediante un servidor o la URL publicada con HTTP/HTTPS. No utilices la apertura directa de archivos mediante `file://` para las pruebas finales.

## 5. Primeros pasos de uso

### Página pública

El archivo `index.html` corresponde a la página que visitarán los clientes. Desde ella podrán consultar la información de la barbería y solicitar una cita.

### Panel administrativo

El archivo `panel-admin.html` corresponde al espacio privado del propietario o administrador.

Para ingresar:

1. Abre la dirección del panel administrativo.
2. Introduce el correo y la contraseña del usuario creado en Firebase Authentication.
3. Una vez dentro, podrás administrar la información del negocio y gestionar las reservas desde el panel.

Completa la información de la barbería desde el panel para que los datos correspondientes se muestren en la página pública.

## 6. Comprobaciones antes de comenzar a trabajar

Se recomienda realizar estas pruebas después de completar la instalación:

- [ ] La página pública abre correctamente en computadora y celular.
- [ ] La información de la barbería corresponde al negocio.
- [ ] El administrador puede iniciar sesión.
- [ ] Una cuenta que no esté autorizada no puede acceder al panel.
- [ ] Los cambios guardados desde el panel se reflejan en la página pública.
- [ ] Se pueden cargar imágenes mediante Cloudinary.
- [ ] Se puede solicitar una reserva desde la página pública.
- [ ] Los horarios reservados dejan de mostrarse como disponibles.
- [ ] El panel permite consultar y gestionar las reservas.
- [ ] Las reglas de Firestore están publicadas y no se utiliza el modo de prueba.
- [ ] La página funciona correctamente desde su dirección HTTPS.

## 7. Solución de problemas

### No puedo iniciar sesión en el panel

- Comprueba que el proveedor Correo electrónico/Contraseña esté activo en Firebase Authentication.
- Verifica que el correo y la contraseña sean correctos.
- Confirma que el UID del usuario tenga un documento correspondiente en `admins` y que incluya `activo: true`.

### Aparece un error de permisos (`permission-denied`)

- Comprueba que hayas publicado las reglas incluidas en `firestore.rules`.
- Verifica que `firebase-config.js` apunte al proyecto correcto.
- Confirma que el usuario administrador tenga su documento de autorización.

### No se guardan los cambios o no aparece la información

- Comprueba la conexión a internet.
- Revisa que la configuración de Firebase sea correcta.
- Verifica que estés consultando la base de datos del mismo proyecto configurado en el sitio.

### No puedo subir imágenes

- Revisa los valores de `cloudinary-config.js`.
- Confirma que el nombre de la nube, el preset unsigned y la carpeta sean correctos.
- Comprueba las restricciones configuradas en Cloudinary.

## 8. Recomendaciones importantes

- Conserva una copia de respaldo de los archivos y de la configuración del proyecto.
- No elimines ni renombres archivos necesarios para el funcionamiento del sistema.
- No mezcles archivos de otras instalaciones o versiones.
- No compartas las credenciales de acceso del administrador.
- Los identificadores de configuración que se utilizan en el navegador son públicos; la protección de la información depende de las reglas de Firestore y de la correcta autorización de los administradores.
- Las cuentas de Firebase, Cloudinary y hosting se administran por separado y no están incluidas en los archivos del proyecto.


## 9. Dominio personalizado con GoDaddy

El dominio es la dirección que los clientes escribirán para visitar la página de la barbería, por ejemplo: `www.tubarberia.com`.

Para contratarlo puedes utilizar **[GoDaddy](https://www.godaddy.com/es)**. Su buscador permite comprobar si el nombre que deseas está disponible y registrarlo. El dominio se contrata por separado: no viene incluido con los archivos del sistema ni con el hosting.

### Comprar un dominio en GoDaddy

1. Entra a [GoDaddy](https://www.godaddy.com/es).
2. Escribe el nombre que te gustaría utilizar, por ejemplo, el nombre comercial de la barbería.
3. Comprueba si está disponible y elige la extensión que prefieras, como `.com` o `.mx`.
4. Revisa el precio del primer periodo y, especialmente, el precio de renovación antes de pagar.
5. Completa el registro utilizando los datos del propietario de la barbería y conserva el acceso a la cuenta.

### Conectar el dominio con Netlify

1. Publica primero el sitio web en Netlify.
2. En el panel del sitio de Netlify, entra a **Domain management** y agrega el dominio personalizado.
3. Netlify mostrará los registros DNS que debes configurar.
4. Entra a la cuenta de GoDaddy, abre la administración del dominio y localiza la sección de DNS.
5. Agrega o modifica los registros DNS siguiendo exactamente los valores que Netlify indique.
6. Regresa a Netlify y espera a que verifique la configuración. La propagación de DNS puede tardar.
7. Comprueba que el dominio abra la página y que HTTPS esté activo.

Los registros DNS pueden variar según la configuración del sitio. Utiliza siempre los valores que aparezcan en el panel de Netlify para ese dominio; no copies registros de otra instalación.

### Renovación del dominio

- Los dominios se registran por un periodo determinado, normalmente de uno o más años, según la extensión y las condiciones del proveedor.
- Para conservar la misma dirección, debes renovarlo antes de su fecha de vencimiento. La renovación se paga directamente en GoDaddy.
- Puedes activar la renovación automática desde la cuenta de GoDaddy, si está disponible, y mantener actualizado el método de pago.
- Si el dominio vence y no se renueva, la página podría dejar de estar disponible desde esa dirección. La recuperación después del vencimiento depende de las condiciones de GoDaddy y podría generar cargos adicionales.
- Revisa periódicamente la fecha de vencimiento y los avisos enviados al correo asociado a la cuenta.

**Recomendación:** registra el dominio a nombre del propietario de la barbería y entrégale el acceso a la cuenta de GoDaddy. Así el cliente conserva el control de su dirección web y puede administrar y pagar sus renovaciones directamente. Si tú realizas la compra o configuración en su nombre, acuerden quién será responsable de la renovación y de su costo.

---

**Fin de la documentación.**
