# GUIA DE DEPLOY - Orbe Global Sports
## sports.orbe-global.com

---

## PASO 1: Subir codigo a GitHub

```bash
# 1. Inicializar git
git init

# 2. Crear .gitignore
echo "node_modules
.env
.env.local
dist
*.log
.DS_Store" > .gitignore

# 3. Commit inicial
git add .
git commit -m "Initial production release - Mundial 2026"

# 4. Crear repo en GitHub (https://github.com/new)
# 5. Subir codigo
git remote add origin https://github.com/TU_USUARIO/orbe-global-sports.git
git push -u origin main
```

---

## PASO 2: Crear proyecto en Railway

1. Ve a https://railway.app
2. Registrate con tu cuenta de GitHub
3. Click **"New Project"**
4. Selecciona **"Deploy from GitHub repo"**
5. Selecciona tu repositorio `orbe-global-sports`
6. Railway detectara automaticamente el `railway.json`

---

## PASO 3: Crear base de datos MySQL

1. En tu proyecto Railway, click **"New"**
2. Selecciona **"Database"** → **"Add MySQL"**
3. Railway creara la base de datos automaticamente
4. Ve a la pestaña **"Variables"** de tu servicio MySQL
5. Copia el valor de `MYSQL_URL`

---

## PASO 4: Configurar variables de entorno

Ve a tu servicio principal en Railway → **"Variables"** y añade:

### Kimi Auth (ya las tienes en tu .env actual)
```
VITE_APP_ID=19e98a86-e972-8cd9-8000-000026982a26
APP_SECRET=tu_app_secret
VITE_KIMI_AUTH_URL=https://auth.kimi.com
KIMI_AUTH_URL=https://auth.kimi.com
KIMI_OPEN_URL=https://open.kimi.com
OWNER_UNION_ID=tu_union_id
```

### Base de datos (pega la URL que copiaste del MySQL)
```
DATABASE_URL=mysql://... (pega aqui la MYSQL_URL)
```

### Stripe (cuando configures pagos)
```
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=https://sports.orbe-global.com
```

### Admin
```
ADMIN_USER_ID=1
```

---

## PASO 5: Generar URL de Railway

1. Ve a **Settings** de tu servicio
2. En **Environment** → **Generate Domain**
3. Copia la URL generada (ej: `orbe-globals.up.railway.app`)

---

## PASO 6: Configurar DNS en tu dominio

Ve a tu proveedor de dominio (donde tienes orbe-global.com):

1. Ve a **DNS Management / Advanced DNS**
2. Añade un registro **CNAME**:
   - **Type:** CNAME Record
   - **Host:** `sports`
   - **Value:** Tu URL de Railway (ej: `orbe-globals.up.railway.app`)
   - **TTL:** Automatic
3. Guarda

Espera 5-30 minutos a que el DNS se propague.

---

## PASO 7: Configurar dominio custom en Railway

1. En Railway → Settings de tu servicio
2. Click **"Custom Domain"**
3. Escribe: `sports.orbe-global.com`
4. Railway verificara el DNS
5. Una vez verificado, tendras HTTPS automatico (SSL gratis)

---

## PASO 8: Sincronizar base de datos

1. Ve a Railway → tu servicio → **Shell**
2. Ejecuta:
```bash
npm run db:push
```

---

## PASO 9: Verificar deploy

Visita: https://sports.orbe-global.com

Si todo funciona, felicidades! Tu plataforma esta en produccion.

---

## Configurar Stripe (despues del deploy)

1. Ve a https://dashboard.stripe.com
2. Crea cuenta business
3. Obtiene tus API keys (modo LIVE)
4. En Railway Variables, añade:
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PUBLISHABLE_KEY`
   - `VITE_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_WEBHOOK_SECRET`
5. En Stripe Dashboard → Webhooks:
   - Endpoint URL: `https://sports.orbe-global.com/api/trpc/stripe.webhook`
   - Event: `checkout.session.completed`

---

## Correos corporativos (Zoho Mail)

1. Ve a https://www.zoho.com/mail
2. Registrate con tu dominio `orbe-global.com`
3. Verifica el dominio (siguiendo instrucciones de Zoho)
4. Crea correos:
   - hola@orbe-global.com
   - soporte@orbe-global.com
   - pagos@orbe-global.com
   - admin@orbe-global.com
