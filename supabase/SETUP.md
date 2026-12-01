# Little Farm: cómo pasar del demo a datos reales

Mientras `shared/config.js` tenga `url` y `key` vacíos, todo el sitio sigue en modo demo (datos de ejemplo en el navegador). Con esos dos valores, el admin, el portal de papás y la página de inscripción usan Supabase. El demo sigue disponible agregando `?demo` a cualquier link.

## 1. Proyecto de Supabase
Tu organización gratis ya tiene 2 proyectos activos (Sonec y C Plus), que es el límite. Opciones:
- Subir la organización a Pro (unos 25 USD al mes, incluye respaldos diarios), o
- Pausar uno de los otros proyectos (deja de funcionar esa app mientras está pausado).

Región recomendada: `us-west-1`.

## 2. Base de datos
Correr en orden: `01_schema.sql` y luego `02_server_only.sql`. Después revisar `get_advisors` (seguridad) sin errores.

## 3. Código de configuración del dueño (una sola vez)
Sin este código nadie puede hacerse dueño, aunque encuentre la página del admin antes que tú:
```sql
insert into public.app_private (key, value)
values ('setup_code', jsonb_build_object('hash', public.sha256_hex('TU-CODIGO')));
```
Entras a `/admin/`, creas tu cuenta, abres "Soy el dueño", escribes tu nombre y el código. El código se borra solo al usarse.

## 4. Funciones del servidor
- `notify` con verify_jwt apagado (los papás no tienen cuenta; la función revisa link y PIN o la sesión del personal). Crea sola sus llaves de avisos la primera vez y las guarda en la base.
- `ai-note` con verify_jwt encendido. Necesita el secreto `ANTHROPIC_API_KEY` (se pone en el panel de Supabase, nunca en el código ni en el chat). Límite: 80 notas al día (`AI_DAILY_CAP`).
- Opcional: `SITE_URL` si el sitio cambia de dirección.

## 5. Auth (panel de Supabase)
- Site URL: `https://cgmillan1.github.io/little-farm-childcare/admin/`
- Redirect URLs: la misma y `https://cgmillan1.github.io/little-farm-childcare/admin/*`
- Confirmación de email encendida. Los registros pueden quedar abiertos: quien se registra sin invitación no ve nada.

## 6. Encender
Poner en `shared/config.js` la URL del proyecto y la publishable key (`sb_publishable_...`). Nunca la service role.

## 7. Antes de recibir familias reales
- Pagos: crea un Payment Link en tu Stripe y ponlo en Inscripciones > Ajustes. El portal solo enlaza; el pago se registra a mano en Pagos.
- Un abogado debe revisar los textos de autorización (recogidas, medicinas, reglas de inscripción).
- Respaldo: Equipo y cuenta > Descargar respaldo, una vez por semana (el plan gratis no guarda respaldos).

## Pruebas
- `python3 supabase/tests/rls_test.py`: 77 pruebas de permisos en un Postgres local.
- `supabase/tests/fake_supabase.py` + `e2e_cloud.py`: 35 pruebas de punta a punta (dueño, inscripción, papá, maestra y conflicto entre dos dispositivos).
