# Assistance 4x4

Plateforme d’assistance destinée aux personnes en difficulté, notamment dans les zones isolées. Le projet est construit avec React et Vite côté client, Node.js et Express côté serveur, et PostgreSQL pour les données.

> **État actuel :** l’authentification (inscription, connexion et consultation du profil connecté) est implémentée et fonctionne. Les alertes SOS, les interventions, la géolocalisation, les notifications et le fonctionnement hors ligne restent des évolutions du projet. Leur présence dans la base ou dans les documents de cadrage ne signifie pas que leurs interfaces ou leurs API sont déjà développées.

## Sommaire

- [Architecture logique](#architecture-logique)
- [Fonctionnalités implémentées](#fonctionnalités-implémentées)
- [Organisation des dossiers](#organisation-des-dossiers)
- [Installation et lancement](#installation-et-lancement)
- [API d’authentification](#api-dauthentification)
- [Tester l’authentification](#tester-lauthentification)
- [Base de données et permissions](#base-de-données-et-permissions)
- [Sécurité et configuration](#sécurité-et-configuration)
- [Fonctionnalités prévues](#fonctionnalités-prévues)

## Architecture logique

L’application suit une architecture client-serveur en trois parties :

```text
┌─────────────────────────────┐
│ Navigateur                  │
│ React + JavaScript + Vite   │
│ Formulaires, session, UI    │
└──────────────┬──────────────┘
               │ HTTP / JSON, API REST
               │ Authorization: Bearer <JWT>
               ▼
┌─────────────────────────────┐
│ API Node.js + Express       │
│ Routes → contrôleurs        │
│          → services         │
│ Validation, bcrypt, JWT     │
└──────────────┬──────────────┘
               │ SQL paramétré via pg
               ▼
┌─────────────────────────────┐
│ PostgreSQL                  │
│ Table users pour l’auth     │
└─────────────────────────────┘
```

Pour une inscription, le navigateur envoie les informations au endpoint `/api/auth/register`. Le contrôleur valide les champs, le service vérifie l’adresse e-mail et calcule le hash bcrypt, puis une requête paramétrée enregistre le compte dans PostgreSQL. La réponse renvoie le profil public et un JWT, jamais le hash du mot de passe.

Pour une connexion, l’API recherche le compte par adresse e-mail, compare le mot de passe saisi au hash bcrypt et renvoie un JWT si les identifiants correspondent. Le client conserve ce jeton dans `localStorage`, puis l’envoie dans l’en-tête `Authorization` pour demander le profil. Le middleware vérifie le jeton avant d’autoriser l’accès à `/api/auth/me`.

## Fonctionnalités implémentées

### Inscription

- Formulaire contrôlé avec nom complet, e-mail, mot de passe et téléphone facultatif.
- Validation côté navigateur et côté serveur.
- Vérification du format de l’e-mail et d’un mot de passe d’au moins 8 caractères.
- Normalisation de l’e-mail en minuscules et suppression des espaces autour des champs texte.
- Refus d’une adresse déjà utilisée, y compris en cas d’inscriptions concurrentes grâce à la contrainte `UNIQUE` de PostgreSQL.
- Hash du mot de passe avec bcrypt avant l’insertion.
- Confirmation visible après la création du compte.

### Connexion et profil

- Connexion avec e-mail et mot de passe.
- Message compréhensible si les identifiants sont erronés.
- JWT signé avec `JWT_SECRET`, valable un jour.
- Vérification du JWT par middleware.
- Page de compte protégée : le profil est chargé avec `/api/auth/me`.
- Déconnexion qui supprime le jeton enregistré dans le navigateur.
- Aucun `password_hash` n’est retourné dans les réponses API.

### Interface

- Pages d’inscription et de connexion, formulaires contrôlés et affichage des erreurs.
- Interface minimaliste et responsive.
- Après connexion, redirection vers l’écran de compte.
- Si le jeton est invalide ou expiré, il est supprimé et l’utilisateur revient à l’écran de connexion.

## Organisation des dossiers

```text
Projet_4x4/
├── client/
│   ├── src/
│   │   ├── App.jsx                 # formulaires, session et compte
│   │   ├── App.css                 # styles des écrans
│   │   ├── index.css               # styles globaux
│   │   └── main.jsx                # point d’entrée React
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/database.js      # pool PostgreSQL
│   │   ├── controllers/authController.js
│   │   ├── middlewares/authMiddleware.js
│   │   ├── routes/authRoutes.js
│   │   ├── services/authService.js
│   │   └── server.js               # Express, CORS, health et routes
│   ├── .env                       # configuration locale, non versionnée
│   └── package.json
├── database/
│   ├── schema.sql                  # schéma initial des cinq tables
│   └── grant_auth_permissions.sql  # droits du rôle applicatif
├── readme1.md                     # document de cadrage
├── readme2.md                     # documentation fonctionnelle existante
└── README.md                      # guide technique du projet
```

Le backend sépare les responsabilités : les routes associent les URL aux contrôleurs, les contrôleurs valident les requêtes et forment les réponses, et le service contient les opérations d’authentification et les requêtes PostgreSQL.

## Installation et lancement

Prérequis : Node.js, npm et PostgreSQL. La base doit être créée et le schéma initial `database/schema.sql` doit déjà avoir été appliqué. Les dépendances du client et du serveur sont définies dans leurs fichiers `package.json`.

La configuration locale du serveur se trouve dans `server/.env`. Elle doit contenir les paramètres suivants (garder les vraies valeurs secrètes) :

```dotenv
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=assistance_4x4
DB_USER=assistance_user
DB_PASSWORD=votre_mot_de_passe_postgresql
JWT_SECRET=une_cle_secrete_longue_et_aleatoire
```

Dans deux terminaux, depuis la racine du projet :

```bash
cd server
npm install
npm run dev
```

```bash
cd client
npm install
npm run dev
```

Ouvrir ensuite l’URL indiquée par Vite, généralement `http://localhost:5173`. Le backend écoute sur `http://localhost:5000`. L’API autorise actuellement l’origine Vite `http://localhost:5173`.

Le serveur expose aussi un contrôle de santé PostgreSQL :

```bash
curl http://localhost:5000/api/health
```

## API d’authentification

Toutes les réponses API sont en JSON. Les erreurs de validation renvoient généralement HTTP `400`, l’e-mail déjà utilisé renvoie `409`, et les identifiants ou jetons invalides renvoient `401`.

| Méthode | Endpoint | Accès | Fonction |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Créer un compte et renvoyer un jeton |
| `POST` | `/api/auth/login` | Public | Vérifier les identifiants et renvoyer un jeton |
| `GET` | `/api/auth/me` | JWT requis | Renvoyer le profil connecté |

Corps attendu pour l’inscription :

```json
{
  "nom": "Camille Martin",
  "email": "camille@example.fr",
  "password": "motdepasse123",
  "telephone": "0612345678"
}
```

`telephone` est facultatif. La réponse réussie contient `success`, `message`, `user` et `token`. L’objet `user` contient l’identifiant, le nom, l’e-mail, le téléphone, le rôle et la date de création, mais pas le hash.

Corps attendu pour la connexion :

```json
{
  "email": "camille@example.fr",
  "password": "motdepasse123"
}
```

Pour consulter le profil, envoyer le jeton reçu à la connexion :

```http
Authorization: Bearer <JWT>
```

## Tester l’authentification

Les exemples suivants supposent que le backend fonctionne sur `localhost:5000`. Remplacer l’adresse et le mot de passe par des valeurs de test.

### 1. Inscrire un nouvel utilisateur

```bash
curl -i -X POST http://localhost:5000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"nom":"Camille Martin","email":"camille.test@example.fr","password":"motdepasse123","telephone":"0612345678"}'
```

Résultat attendu : HTTP `201`, un message de création, un objet `user` et un `token`.

### 2. Vérifier le refus d’un e-mail déjà utilisé

Renvoyer la même inscription. Résultat attendu : HTTP `409` et un message indiquant que l’adresse est déjà utilisée.

### 3. Vérifier le refus d’un mot de passe trop court

```bash
curl -i -X POST http://localhost:5000/api/auth/register \
  -H 'Content-Type: application/json' \
  -d '{"nom":"Camille Martin","email":"autre.test@example.fr","password":"court"}'
```

Résultat attendu : HTTP `400` et une indication de la longueur minimale de 8 caractères.

### 4. Se connecter

```bash
curl -i -X POST http://localhost:5000/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email":"camille.test@example.fr","password":"motdepasse123"}'
```

Résultat attendu : HTTP `200` avec un nouvel objet `user` et un `token`. Avec un mauvais mot de passe, le résultat attendu est HTTP `401`.

### 5. Consulter le profil

Copier le jeton de la réponse de connexion et le placer à la place de `<JWT>` :

```bash
curl -i http://localhost:5000/api/auth/me \
  -H 'Authorization: Bearer <JWT>'
```

Avec un jeton valide, le profil est renvoyé. Sans l’en-tête ou avec un jeton invalide/expiré, l’API répond HTTP `401`.

### 6. Vérifier le hash PostgreSQL

Connecté à la base, rechercher le compte de test :

```sql
SELECT email, password_hash
FROM users
WHERE email = 'camille.test@example.fr';
```

`password_hash` doit contenir une valeur bcrypt (souvent préfixée par `$2b$`), pas le mot de passe en clair. Ne pas copier le hash ou les secrets dans un rapport public.

## Base de données et permissions

`database/schema.sql` définit les tables existantes : `users`, `sos_alerts`, `interventions`, `intervention_members` et `notifications`. L’authentification utilise la table `users` déjà existante, avec `nom`, `email`, `password_hash`, `telephone`, `role` et les colonnes de position. Aucune modification de structure n’a été requise pour l’authentification.

Le compte PostgreSQL configuré dans `DB_USER` a besoin de lire et d’insérer dans `public.users`, et d’utiliser sa séquence `public.users_id_seq` pour l’identifiant `SERIAL`. Si PostgreSQL renvoie une erreur de permission, exécuter le script avec le propriétaire de la base ou un administrateur. Par exemple, depuis la racine du projet :

```bash
sudo -u postgres psql -d assistance_4x4 -f database/grant_auth_permissions.sql
```

Le script accorde uniquement `USAGE` sur le schéma `public`, `SELECT` et `INSERT` sur `users`, ainsi que `USAGE` et `SELECT` sur sa séquence. Il ne supprime ni ne modifie les données.

## Sécurité et configuration

- Les requêtes SQL utilisent des paramètres `$1`, `$2`, etc.
- Les mots de passe sont hashés avec bcrypt (12 rounds) avant leur insertion.
- Les jetons sont signés avec `JWT_SECRET` et expirent après un jour.
- La clé JWT et les identifiants PostgreSQL restent dans `server/.env`; ne jamais les publier ni les intégrer au frontend.
- Le middleware exige un en-tête `Authorization: Bearer <JWT>` pour `/api/auth/me`.
- Les réponses de profil ne contiennent pas `password_hash`.
- L’adresse e-mail est unique en base et une erreur de doublon concurrent est aussi traitée.
- Le JWT est stocké dans `localStorage` côté navigateur. Pour un déploiement public, il faudra revoir le stockage de session et configurer HTTPS ainsi que les origines CORS autorisées.

## Fonctionnalités prévues

Les éléments suivants sont présents dans le cadrage ou représentés par les tables existantes, mais ne sont pas encore implémentés comme fonctionnalités complètes :

- Création, diffusion et suivi d’alertes SOS.
- Position GPS, cartographie et recherche d’utilisateurs à proximité.
- Acceptation d’une intervention, désignation du responsable et gestion des assistants.
- Notifications temps réel avec Socket.IO (la dépendance est installée, mais le serveur Socket.IO n’est pas encore configuré).
- Fonctionnement hors ligne et relais entre appareils.
- Parcours, zones à risque, commandes et services complémentaires.

Ces fonctions pourront être ajoutées progressivement sans confondre les tables déjà préparées avec des API déjà disponibles.
