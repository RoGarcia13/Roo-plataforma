# Roo · RUKA café, versión lista para subir a Vercel

Esta carpeta es la web completa. Sube **todos los archivos tal cual**, con `index.html` en la raíz y sin cambiarles el nombre.

## Links que vas a tener

Cambia `tu-proyecto.vercel.app` por la dirección que te dé Vercel:

- **Para Instagram y Google Maps (pantalla del cliente):** `https://tu-proyecto.vercel.app/ruka`
- **Carta directa:** `https://tu-proyecto.vercel.app/carta`
- **Entrada de Roo (plataforma):** `https://tu-proyecto.vercel.app/`
- **Ingreso del personal:** `https://tu-proyecto.vercel.app/equipo`
- **QR de mesa:** cada QR que genera la web ya usa la dirección real del sitio, por ejemplo `.../#mesa-S1`.

## 1. Crear la cuenta de GitHub (gratis)

1. Entra a github.com y toca **Sign up**. Usa tu correo.
2. Confirma el correo con el código que te mandan.

## 2. Crear el repositorio y subir los archivos

1. En GitHub, toca **+** (arriba a la derecha) y luego **New repository**.
2. En nombre pon `roo-ruka`. Puede ser **Private**. Toca **Create repository**.
3. En la página nueva, toca **uploading an existing file**.
4. Arrastra **todo el contenido** de esta carpeta, incluidas las carpetas `ruka`, `carta`, `equipo` y `roo`. No arrastres la carpeta de afuera, solo lo que tiene adentro.
5. Abajo toca **Commit changes**.

## 3. Publicar en Vercel

1. En Vercel, en "Import Git Repository", toca **Continue with GitHub** y da permiso a tu cuenta.
2. Elige el repositorio `roo-ruka` y toca **Import**.
3. En **Framework Preset** elige **Other**. Deja vacíos el comando de build (Build Command) y la carpeta de salida (Output Directory).
4. Toca **Deploy**. En menos de un minuto te da tu dirección `.vercel.app`.

Cada vez que subas archivos nuevos al repositorio, Vercel actualiza la web solo.

## Actualizar la web (cuando te mande una versión nueva)

1. Descomprime el archivo nuevo.
2. En GitHub, abre tu repositorio y toca **Add file** y luego **Upload files**.
3. Arrastra todo el contenido de la carpeta nueva. GitHub reemplaza los archivos que tienen el mismo nombre.
4. Toca **Commit changes**. Vercel actualiza la web solo en uno o dos minutos.
5. En el celular, cierra la pestaña y vuelve a abrir el link. Para saber si ya cargó la versión nueva, abre el menú (las tres rayas): abajo dice la versión, por ejemplo "Versión del 28 dic · 9".

## 4. Conectar el dominio roo.com.pe (cuando lo compres en punto.pe)

1. En Vercel, abre el proyecto, entra a **Settings** y luego a **Domains**.
2. Escribe `roo.com.pe` y toca **Add**. Vercel te muestra los datos que hay que poner (un registro **A** y, para `www`, un **CNAME**).
3. En punto.pe, en la administración de tu dominio, busca **DNS** o **Zona DNS** y copia exactamente esos datos.
4. Espera a que Vercel marque el dominio como **Valid**. Puede tardar desde minutos hasta unas horas.
5. Para RUKA puedes agregar también `ruka.roo.com.pe` en el mismo lugar.

## Entrar al sistema (equipo)

En **Ingresar** escribes tu usuario y tu PIN. La primera vez creas tu propia contraseña; después entras con usuario y contraseña. Cuentas de prueba: gerencia@ruka (PIN 1111), administracion@ruka (2222), mozo.1@ruka (3333), barista.1@ruka (4444), cocina.1@ruka (5555), caja.1@ruka (6666). Gerencia crea más personas, cambia usuario y PIN, y reinicia contraseñas en **Avatares y equipo → Cuentas del equipo**.

## Sedes

Entra como gerencia (usuario `gerencia`) y abre **Sedes** en el menú del sistema. Ahí escribes el nombre y la dirección, y tocas **Añadir sede**. La sede aparece sola en **Ubícanos** de la web del cliente, con su botón **Cómo llegar** (Google Maps) y **Reservar aquí**. La nueva sede copia la carta y el diseño, y empieza con su propia caja, pedidos, inventario, personal y horarios. Desde Sedes ves el total de todas juntas y entras a cada una. El personal elige su sede al ingresar.

## Añadir trabajadores

Como gerencia, abre **Avatares** (Equipo) y toca **＋ Añadir trabajador**. Pones el nombre y el puesto. La persona aparece en el ingreso, en avatares, en horarios y en permisos de esa sede, y entra escribiendo su nombre.

## Importante

- Es una demo: los pedidos, la caja y los turnos se guardan solo en el navegador de cada aparato. Todavía no hay una base de datos ni cuentas reales.
- Los pagos (Niubiz, Yape/Plin, SUNAT) están simulados.
- El botón de WhatsApp lleva al +51 980 598 517.


## Versión 7
- Nuevo archivo roo-demos.js: demo de Tienda Lucero (#tienda, equipo en #tienda-equipo) y de Sumaq, peluquería y barbería (#barberia, equipo en #barberia-equipo).
- Cuentas de prueba: gerencia@lucero PIN 1111, caja@lucero PIN 2222, gerencia@sumaq PIN 1111, diego.mamani@sumaq PIN 2222, valeria.torres@sumaq PIN 3333.

## Versión 8
- La página empieza en Roo. "Ingresar" abre la entrada de Roo: cada persona entra con su correo de trabajo (nombre@empresa.com.pe) y Roo la lleva a su empresa.
- Nueva demo: Hotel Kuntur (#hotel, equipo en #hotel-equipo). Cuentas: gerencia@kuntur.com.pe PIN 1111, recepcion@kuntur.com.pe PIN 2222.
- Las cuentas de prueba ahora terminan en .com.pe: gerencia@ruka.com.pe, gerencia@lucero.com.pe, gerencia@sumaq.com.pe (PIN 1111). Lo escrito sin .com.pe también entra.
- Equipo interno de Roo (#roo-admin): admin@roo.com.pe PIN 0000. Desde ahí se crean empresas nuevas con su cuenta de gerencia.
