# Votómetro Premios Tweens 2026 · Vercel

Proyecto listo para Vercel: `public/` contiene la página y `api/` sus funciones serverless. El estado compartido vive en Upstash Redis.

## Configuración inicial
1. Crea un repositorio GitHub privado o público y sube el contenido de esta carpeta.
2. En Vercel, selecciona **Add New → Project**, importa ese repositorio y despliega.
3. En el proyecto, abre **Storage / Marketplace**, instala **Upstash for Redis** y conecta la base de datos al proyecto. Vercel inyecta las variables Redis necesarias.
4. En **Settings → Environment Variables**, crea `ACCESS_CODE` con el código que usarán líderes y master (por defecto es `PREMIOSTWEENS2026`).
5. Haz un nuevo deploy para aplicar la variable.

El proyecto usa `/api/state`, `/api/vote`, `/api/leader-auth`, `/api/master-auth` y `/api/admin`. La integración debe proveer `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`.

## Uso durante el evento
En cada teléfono selecciona **Líder de mesa**, elige la mesa y registra cada voto comunicado por el grupo. En el equipo conectado al proyector selecciona **Equipo master / proyección**; desde ahí se puede cerrar, abrir o reiniciar el conteo. Los porcentajes se comparten entre dispositivos.

El mismo código permite acceder como master y líder. Quien lo conozca puede reiniciar o cerrar la votación.
