# Tontine V2

Application de gestion de tontine : frontend React/Vite, API Express et base MySQL.

## Configuration locale

1. Créez `backend/.env` à partir de `backend/.env.example`, renseignez les accès MySQL de `db_tontine` et définissez un `JWT_SECRET` aléatoire d'au moins 32 caractères.
2. Pour une base existante conforme au schéma du projet, exécutez une seule fois [`backend/migrations/001_auth_group_invites.sql`](backend/migrations/001_auth_group_invites.sql). Pour une nouvelle base, suivez [`DATABASE_SCHEMA.md`](DATABASE_SCHEMA.md), qui décrit le schéma complet.
3. Installez les dépendances du backend (`cd backend; npm install`) et démarrez l'API (`npm start`, port 5000).
4. À la racine, installez les dépendances frontend (`npm install`) et démarrez Vite (`npm run dev`, port 5173). `VITE_API_URL` permet de remplacer l'URL locale de l'API.

En production, configurez `NODE_ENV=production` et `FRONTEND_ORIGIN` avec l'origine HTTPS exacte du frontend. Le jeton est stocké dans un cookie `httpOnly`, `SameSite=Lax` et `Secure` en production. Les mots de passe existants doivent déjà être hachés avec bcrypt; les mots de passe en clair des anciennes données d'exemple ne sont pas acceptés.

## API

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`
- `GET /api/dashboard`
- `GET /api/groupes`, `GET /api/groupes/:id`, `POST /api/groupes`, `POST /api/groupes/join`
- `GET /api/historique`
- `PUT /api/user/profile`
- `GET /api/membres` (route historique `/membres` conservée)

Toutes les routes sauf inscription, connexion et déconnexion nécessitent le cookie de session.
