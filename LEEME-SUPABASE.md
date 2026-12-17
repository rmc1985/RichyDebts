# Me Deben con cuenta (Supabase)

Ahora la app pide **correo y contraseña**, y si olvidas la contraseña te manda un **código al correo**.
Tus datos se guardan en Supabase (no en el navegador), así que se recuperan y funcionan en varios dispositivos.

## Configuración (una sola vez)

1. Crea un proyecto gratis en https://supabase.com.
2. **SQL Editor > New query**: pega `supabase.sql` y presiona *Run*.
3. **Authentication > Emails** (plantillas). En **Confirm signup** y en **Magic link**, pon en el cuerpo el código:
   `Tu código es: {{ .Token }}`
   (sin esto, el correo llega con un enlace y no con el código).
4. **Project Settings > API**: copia *Project URL* y la clave *anon public*. Pégalas en `index.html`:
   `const SB_URL='...', SB_KEY='...'`
   La clave anon es pública por diseño; lo que protege tus datos son las reglas (RLS) del paso 2.
5. Sube `index.html` y `sw.js` a tu repo de GitHub (reemplazan a los actuales).
6. Abre la app, toca **Crear cuenta**, escribe el código que te llega. Después, en
   **Authentication > Sign In / Providers > Email**, desactiva *Allow new users to sign up*
   para que nadie más pueda registrarse.

## Tus datos anteriores

Abre la app en el mismo dispositivo y navegador donde ya tenías tus datos e inicia sesión:
te pedirá la **contraseña anterior** una sola vez para pasarlos a tu cuenta. Si ya no la recuerdas,
esos datos viejos no se pueden abrir (estaban cifrados con ella).
Los respaldos `.json` de la versión anterior también se pueden restaurar (piden esa contraseña).

## Lo que debes saber

- La sesión queda abierta en el dispositivo. **Cerrar sesión** (Ajustes) borra la copia local.
- Hay una copia local de tus datos para abrir la app sin internet; los cambios se suben al volver la conexión.
- Si guardas desde dos dispositivos a la vez, el segundo recibe un aviso y recarga los datos más recientes.
- Plan gratis de Supabase: el proyecto se pausa tras una semana sin uso (se reactiva desde su panel, sin perder datos).
- El servicio de correo incluido en Supabase tiene un límite bajo de envíos por hora: alcanza para uso personal.
- Los datos están protegidos por tu cuenta, pero ya no cifrados de punta a punta como antes.
