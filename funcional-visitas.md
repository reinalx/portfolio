# Funcional — Gestión de Visitas (Inditex)

> Documento en construcción. Se va completando por bloques.
> Marcado con ⚠️ lo que hay que confirmar (dudas de transcripción / términos).

## 1. Objetivo

El módulo de **Visitas** gestiona las visitas a **todas las centrales de Inditex**.
Actualmente el despliegue está prácticamente completo; solo queda por salir en
**Lyon** y **Malpica**. Con esas dos, se cierra el servicio en todas las
localizaciones.

## 2. Concepto de "visita"

Una visita se compone de:

- **Invitados**: una o varias personas que vienen a visitar.
- **Anfitriones (hosts)**: una o varios (1..N).
- **Fechas concretas**, que pueden ser:
  - **Seguidas** (p. ej. de lunes a viernes), o
  - **Salteadas** (p. ej. lunes–martes y jueves–viernes).

## 3. Tipos de visita

Existen dos tipos:

1. **Trabajos planificados**
2. **Visitas comerciales**

Al principio estaban muy diferenciados, pero uno de los objetivos del equipo en
los últimos meses ha sido **unificarlos**. Hoy esta distinción de tipología
**solo se mantiene en Arteixo**; en el resto de localizaciones se usa únicamente
**visita comercial**, porque ya tiene todas las capacidades del trabajo
planificado.

### 3.1. Trabajos planificados (solo Arteixo)

Se diferencian por dos restricciones:

- Solo admiten **fechas seguidas** (p. ej. de lunes a viernes); **no** pueden
  ser salteadas.
- Siempre en la **misma franja horaria**, de **00:00 a 23:59** (todo el día).
  Dan acceso a la persona a entrar durante toda la jornada.

Uso típico: personas que van a visitar Inditex (como nosotros), gente que viene
a hacer reparaciones, etc.

### 3.2. Visitas comerciales

Más orientadas a, por ejemplo:

- Entrevistas.
- Comparecencias ⚠️ (dictado poco claro).
- Sobre todo, comerciales que vienen a **traer telas** y **vender a Inditex**.

## 4. Origen de los datos

Los datos de las personas se obtienen de **People Search**.

- **People Search**: aplicación que consulta datos de empleados de Inditex en
  **DB2**. Es compleja pero muy potente; permite búsquedas de todo tipo.
- El *research* corporativo se apoya en **Pontegadea**, la empresa matriz de
  Inditex (Sergio puede ampliar este punto).

Antes se consultaban más aplicaciones, pero por simplicidad ahora las fuentes
son **People Search** y **datos de Pontegadea / base de datos**.

Sergio está desarrollando una funcionalidad para **añadir excepciones**: personas
que, por ciertas características, necesitan ser anfitriones pero **no son
empleados de Inditex**.

## 5. Quién puede ser anfitrión (host)

- **Empleados internos de Inditex** de esa localización.
  - Ejemplo: en Arteixo puedo poner a Tomás como anfitrión porque es de Arteixo.
    Si me voy a otra localización, no aparecerá y no será posible asignarlo.
- **Empleados de Pontegadea.**
- **Excepciones concretas**, que se solicitan por **Remedy** o por **correo** al
  equipo.

## 6. Quién puede ser invitado

- **Empleados internos de Inditex** (consultados contra este servicio).
- **Datos introducidos por el usuario.**

## 7. Asignaciones por día

Por cada día de la visita se puede asignar:

- **EAT**: invitación a comer.
- **Saldo.**

## 8. Qué ocurre al crear una visita (por detrás)

- Se llama a **Prosegur** para dar de alta el acceso, **si la localización tiene
  la integración con Prosegur** (a través de **Visitas Cloud**).
- Se envían **correos** distintos en función del **tipo de visita**, etc.

## 9. Tipo de acceso

Una visita tiene además un **tipo de acceso**, que indica **cómo acceden los
invitados**: **Semacar** (servicio de transporte), taxi, coche propio, etc.
Cada invitado puede venir de una forma distinta.

## 10. El día de la visita (flujo del invitado)

Interviene la aplicación **WorkOn Inditex** ⚠️ ("Workbench"), gestionada por un
equipo externo del que **nosotros somos subcontrata** ⚠️.

1. El invitado **descarga la app** (se le indica en el correo).
2. Introduce el **correo** usado en la invitación (todo va **asociado al correo**;
   si tiene otra visita con otro correo, ese no funcionará).
3. La app le deja entrar si existe una **visita pendiente de hoy a 9 días** vista.
   (Motivo de los 9 días: desconocido ⚠️.)
4. WorkOn Inditex llama a un servicio de **autenticación** que genera un **OTP** y
   se lo **envía por correo** al usuario.
5. El usuario introduce el **OTP** → obtiene acceso para ver sus visitas, saldo,
   QR, reservar comedor, etc.
6. Cada invitado recibe su **propio QR** según el **área** a la que deba dirigirse,
   e indica a qué **garita** ir.
7. En la garita, se **lee el QR**; desde **Prosegur** se registra el acceso.
   Mediante un proceso, registramos la visita y damos **OK** para que pueda entrar.
8. Cuando el invitado entra, se envía un **correo al anfitrión** avisando de que
   ha llegado su visita.
9. A partir de ahí, el invitado puede usar el **QR** para **vending / saldo** o
   para el **comedor** (si se le ha reservado).

## 11. Caso especial — Tordera

Existe una aplicación de reservas propia, **Booking** (se detallará otro día).

**Tordera** tiene su propio **sistema de reserva de salas**. Este flujo especial
**solo se dispara cuando se selecciona "la sala grande" como área** en Tordera:
en ese caso, al entrar la persona se **reserva la sala** en ese sistema.

Por detrás:

- **Visitas** llama a **Prosegur Adapter**.
- **Prosegur Adapter** llama a ese **servicio externo** de reservas.

Motivo: es un entorno que **no tiene Visitas Cloud**, por lo que no dispone de la
integración estándar. Es algo que se quiere **cambiar/retirar** más adelante: el
**Prosegur Adapter hace más cosas de las que debería** y no es la solución
deseada.
