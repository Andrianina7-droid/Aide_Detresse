# Plateforme d'assistance en zones isolées

## 1. Présentation du projet

Ce projet consiste à développer une plateforme d'assistance destinée aux personnes qui se trouvent en situation de difficulté ou de danger, notamment dans les zones isolées où l'accès aux secours et aux moyens de communication peut être limité.

La plateforme permet aux utilisateurs de signaler une situation d'urgence à travers un bouton SOS, de transmettre leur position géographique et de recevoir une assistance de la part des personnes situées à proximité.

Elle vise également à faciliter la coordination des interventions, à prévenir les situations à risque et à proposer des services complémentaires.

**Objectif principal :** réduire le temps d'attente des personnes en difficulté et améliorer la coordination des secours, y compris dans les zones où la connectivité est limitée.

## 2. Problématique

Dans certaines zones, une personne en difficulté peut rencontrer plusieurs obstacles :

- Absence ou faiblesse du réseau Internet et GSM.
- Éloignement des services de secours.
- Difficulté à communiquer sa position exacte.
- Manque de coordination entre les personnes susceptibles d'intervenir.
- Retard dans la prise en charge d'une situation d'urgence.

La problématique centrale est donc la suivante :

**Comment permettre à une personne en difficulté de signaler une urgence, de transmettre sa position et d'obtenir une assistance rapide, même dans une zone où les moyens de communication classiques sont indisponibles ?**

## 3. Objectifs du projet

### Objectif général

Concevoir une plateforme numérique d'assistance permettant de mettre en relation les personnes en difficulté avec les personnes ou organismes susceptibles de leur venir en aide.

### Objectifs spécifiques

- Permettre le déclenchement rapide d'une alerte SOS.
- Localiser géographiquement les utilisateurs.
- Identifier les personnes pouvant intervenir à proximité.
- Faciliter l'acceptation et la coordination des interventions.
- Améliorer le suivi des situations d'urgence.
- Prévoir un fonctionnement dégradé en cas de perte de connexion.
- Étudier une solution de transmission locale entre appareils.

## 4. Acteurs du système

Le système comporte quatre acteurs principaux et un acteur technique.

| Acteur | Responsabilités |
|---|---|
| Utilisateur | Créer un compte, consulter la carte, déclencher un SOS et demander de l'aide. |
| Secours / Intervenant | Recevoir les alertes, accepter ou refuser une intervention et aider la personne en difficulté. |
| Commerçant | Proposer des produits et traiter les commandes. |
| Administrateur | Superviser les utilisateurs, les alertes et les interventions. |
| Système | Gérer automatiquement les alertes, les notifications, la géolocalisation et les vérifications. |

Un utilisateur inscrit peut également recevoir une alerte et proposer son aide lorsqu'il se trouve à proximité.

## 5. Fonctionnalités du système

Les fonctionnalités sont organisées en plusieurs étapes de développement.

### Étape 1 — Gestion des utilisateurs et géolocalisation

- Inscription et connexion.
- Gestion des profils et des rôles.
- Affichage d'une carte interactive.
- Localisation GPS de l'utilisateur.
- Identification des zones à risque.
- Avertissement lorsqu'un utilisateur entre dans une zone dangereuse.

### Étape 2 — Système SOS et assistance

- Déclenchement d'une alerte SOS.
- Transmission de la position géographique.
- Identification des utilisateurs proches.
- Diffusion simultanée des alertes.
- Acceptation ou refus d'une intervention.
- Désignation d'un responsable principal.
- Possibilité d'ajouter des assistants.
- Escalade vers l'administrateur en l'absence de réponse.

### Étape 3 — Fonctionnement en zone isolée

- Enregistrement local d'un SOS sans connexion.
- Synchronisation des données lorsque la connexion revient.
- Déclaration d'un trajet.
- Détection d'un retard par rapport au trajet prévu.
- Vérification périodique de la sécurité de l'utilisateur.
- Étude d'un mécanisme de transmission locale entre appareils.

### Étape 4 — Services complémentaires

- Consultation des produits disponibles.
- Commande de produits.
- Gestion des commandes par les commerçants.
- Simulation d'un itinéraire de livraison par drone.
- Confirmation de la réception d'une commande.

### Fonctionnalités bonus

- Signalement des zones dangereuses.
- Partage de position avec consentement.
- Demande d'assistance médicale.
- Chatbot d'assistance.
- Notifications et alertes en temps réel.

## 6. Fonctionnement détaillé du système SOS

Le système SOS constitue le cœur de la plateforme.

### 6.1 Déclenchement

Lorsqu'un utilisateur se trouve en difficulté :

1. Il appuie sur le bouton SOS.
2. Un compte à rebours de 5 secondes lui permet d'annuler une activation accidentelle.
3. Si l'alerte n'est pas annulée, le système récupère les informations disponibles.
4. Un identifiant unique est attribué au SOS.
5. L'alerte est transmise au serveur lorsque la connexion est disponible.

Les informations associées à l'alerte comprennent notamment :

- Identifiant du SOS.
- Identifiant de l'utilisateur.
- Coordonnées GPS.
- Date et heure.
- Type d'urgence.
- Description éventuelle.
- Niveau d'urgence.
- Statut de l'alerte.

### 6.2 Distribution des alertes

Les alertes sont distribuées simultanément aux utilisateurs inscrits situés dans un rayon initial de 10 km.

Les destinataires ne sont pas obligatoirement des intervenants professionnels : tout utilisateur inscrit situé à proximité peut proposer son aide.

### 6.3 Protection de la localisation

Avant l'acceptation d'une intervention, les destinataires reçoivent une localisation approximative.

La position exacte est communiquée au responsable principal après validation de son acceptation.

### 6.4 Délai de réponse

Le système prévoit un délai de 30 secondes pour obtenir une réponse.

Les différents états sont :

- Envoyée : le système a tenté de transmettre l'alerte.
- Reçue : l'appareil destinataire a confirmé sa réception.
- Acceptée : une personne s'engage à intervenir.
- Refusée : une personne refuse l'intervention.
- Sans réponse : aucune réponse n'a été obtenue dans le délai prévu.

### 6.5 Absence de réponse

Si personne n'accepte l'intervention après 30 secondes :

1. Le rayon de recherche passe de 10 km à 20 km.
2. Le système contacte principalement les nouveaux utilisateurs situés dans cette zone supplémentaire.
3. L'administrateur est également alerté.

### 6.6 Plusieurs personnes acceptent

Si plusieurs personnes acceptent presque simultanément :

- La première acceptation valide devient responsable principal.
- Les autres personnes peuvent proposer leur aide.
- Le responsable principal décide d'accepter ou non ces assistants.
- Les assistants autorisés peuvent participer à l'intervention.

L'objectif est d'éviter plusieurs interventions indépendantes et de maintenir une coordination claire.

## 7. Architecture technique

### 7.1 Type d'architecture

Le projet adopte une architecture **client-serveur modulaire**, composée d'un frontend, d'un backend, d'une base de données et de mécanismes de communication.

Une partie complémentaire sera consacrée au fonctionnement hors ligne.

### 7.2 Schéma général

```text
                UTILISATEURS
                      |
                      v
        +----------------------------+
        |       FRONTEND             |
        | React + JavaScript + Vite  |
        |                            |
        | Interfaces, carte, GPS, SOS|
        +----------------------------+
                      |
             HTTP / REST API
             Socket.IO (temps réel)
                      |
                      v
        +----------------------------+
        |         BACKEND            |
        |       Node.js              |
        |        Express             |
        |                            |
        | Authentification           |
        | Utilisateurs               |
        | Géolocalisation            |
        | SOS et interventions       |
        | Notifications              |
        +----------------------------+
                      |
                      v
        +----------------------------+
        |       BASE DE DONNÉES      |
        | PostgreSQL + PostGIS       |
        |                            |
        | Utilisateurs, SOS, positions|
        | Interventions, historiques |
        +----------------------------+


        COMMUNICATION HORS LIGNE
        (composant complémentaire)

        Téléphone A <--> Téléphone B
              Bluetooth / Wi-Fi Direct
                       |
                       v
              Téléphone C
              Stockage et relais
                       |
                       v
              Appareil connecté
                       |
                       v
                  SERVEUR
```

Le schéma représente deux modes de fonctionnement distincts : le mode connecté et le mécanisme de relais local envisagé.

### 7.3 Frontend — Interface utilisateur

**Technologies : React, JavaScript et Vite.**

Le frontend représente la partie visible de l'application.

Il est responsable de :

- L'affichage des pages et des interfaces.
- La navigation entre les différentes fonctionnalités.
- La gestion des formulaires.
- L'affichage de la carte.
- La récupération de la position GPS.
- Le déclenchement des alertes SOS.
- L'affichage des notifications.
- La consultation et le suivi des interventions.

Bibliothèques et outils envisagés :

| Technologie | Utilisation |
|---|---|
| React | Construction des interfaces. |
| Vite | Environnement de développement et compilation. |
| React Router | Navigation entre les pages. |
| Leaflet | Affichage des cartes interactives. |
| OpenStreetMap | Données cartographiques. |
| Geolocation API | Récupération de la position GPS. |
| Fetch API | Communication avec le backend. |
| Socket.IO Client | Échanges en temps réel. |
| LocalStorage / IndexedDB | Conservation locale des données. |

L'application sera conçue pour être accessible depuis un téléphone à travers une interface web adaptée aux écrans mobiles. Une évolution vers une PWA installable est également prévue.

### 7.4 Backend — Serveur

**Technologies : Node.js et Express.**

Le backend constitue le centre de traitement de l'application.

Il reçoit les requêtes du frontend, applique les règles métier, communique avec la base de données et organise les interventions.

Il sera organisé en modules :

| Module | Responsabilité |
|---|---|
| Authentification | Inscription, connexion et vérification des accès. |
| Utilisateurs | Gestion des comptes, profils et rôles. |
| Géolocalisation | Traitement des coordonnées et recherche de proximité. |
| SOS | Création, traitement et suivi des alertes. |
| Interventions | Acceptation, refus et désignation des responsables. |
| Notifications | Distribution des alertes et événements. |
| Administration | Supervision et escalade des alertes. |
| Commandes | Gestion des commandes et des commerçants. |

Le backend sera également chargé de vérifier les autorisations avant de transmettre les informations sensibles, notamment les coordonnées exactes d'une personne en difficulté.

### 7.5 Base de données

**Technologies : PostgreSQL et PostGIS.**

PostgreSQL assurera le stockage structuré des données.

PostGIS permettra d'effectuer des opérations géographiques, notamment la recherche des utilisateurs situés dans un rayon donné.

Principales tables envisagées :

| Table | Description |
|---|---|
| `users` | Informations des utilisateurs. |
| `roles` | Rôles et autorisations. |
| `sos_alerts` | Informations des alertes SOS. |
| `locations` | Positions géographiques. |
| `interventions` | Informations des interventions. |
| `intervention_members` | Participants aux interventions. |
| `notifications` | Notifications et leur état. |
| `safety_checks` | Vérifications périodiques de sécurité. |
| `risk_zones` | Zones considérées comme dangereuses. |
| `products` | Produits proposés par les commerçants. |
| `orders` | Commandes effectuées. |

### 7.6 Communication en temps réel

**Technologie : Socket.IO.**

Socket.IO permettra au serveur et aux clients d'échanger des événements sans devoir actualiser constamment les pages.

Exemples d'événements :

| Événement | Description |
|---|---|
| `sos:created` | Création d'un nouveau SOS. |
| `sos:received` | Confirmation de réception. |
| `sos:accepted` | Acceptation d'une intervention. |
| `sos:refused` | Refus d'une intervention. |
| `sos:assigned` | Désignation du responsable principal. |
| `intervention:updated` | Mise à jour d'une intervention. |
| `location:updated` | Mise à jour d'une position autorisée. |

La réception d'une notification ne signifie pas que son destinataire a accepté l'intervention.

### 7.7 Authentification et sécurité

Les technologies prévues sont :

- JWT : gestion des jetons d'authentification.
- bcrypt : hachage des mots de passe.
- Middleware Express : vérification des autorisations.
- HTTPS : sécurisation des échanges en production.

Les mesures de sécurité comprendront également :

- Protection des données personnelles.
- Contrôle d'accès selon les rôles.
- Protection des coordonnées GPS.
- Vérification des droits avant l'accès à une localisation exacte.
- Validation des données reçues par le serveur.

## 8. Fonctionnement hors ligne

### 8.1 Problème technique

Lorsqu'un utilisateur se trouve dans une zone sans Internet et sans réseau GSM, son téléphone ne peut pas communiquer directement avec un serveur distant.

La simple utilisation de React ou d'une application web ne suffit donc pas à garantir la transmission d'un SOS dans une zone totalement isolée.

### 8.2 Première solution : stockage local et synchronisation

Lorsque la connexion est indisponible :

1. L'utilisateur déclenche un SOS.
2. L'application récupère les informations GPS disponibles.
3. Elle enregistre le SOS localement.
4. Elle conserve son identifiant et sa date de création.
5. Lorsque la connexion revient, elle transmet les alertes en attente au serveur.
6. Le serveur vérifie les identifiants pour éviter les doublons.

Cette solution permet de ne pas perdre une alerte créée hors connexion, mais elle ne garantit pas une intervention immédiate.

### 8.3 Deuxième solution : transmission locale entre appareils

Pour aller plus loin, le projet étudiera un mécanisme de transmission de type **Store and Forward**.

Principe :

- Un téléphone crée un SOS.
- Un téléphone compatible à proximité reçoit et conserve le message.
- Il peut retransmettre ce message à d'autres appareils participants.
- Lorsqu'un appareil retrouve Internet, il transmet le SOS au serveur.

Technologies envisagées :

| Technologie | Utilisation |
|---|---|
| Bluetooth Low Energy | Découverte des appareils proches et échanges locaux. |
| Wi-Fi Direct | Communication directe entre appareils compatibles. |
| Android natif | Gestion plus avancée des communications et tâches en arrière-plan. |
| Stockage local | Conservation temporaire des messages en attente. |

Cette partie représente un défi technique indépendant du développement principal.

**Limite :** le système ne peut pas garantir qu'un SOS atteindra les secours si aucun appareil relais n'est disponible ou si aucun chemin ne permet de rejoindre un appareil connecté. Les contraintes des systèmes mobiles, notamment lorsque l'application est fermée, devront être testées.

## 9. Organisation du projet

### Arborescence technique

```text
assistance-platform/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── layouts/
│       ├── hooks/
│       ├── contexts/
│       ├── services/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
│
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── routes/
│       ├── middlewares/
│       ├── models/
│       ├── services/
│       ├── sockets/
│       ├── utils/
│       └── server.js
│
├── database/
│   ├── schema.sql
│   └── seeds.sql
│
├── mobile-offline/
│   └── android/
│
├── docs/
│   └── architecture.md
│
├── .gitignore
└── README.md
```

### Description des dossiers

**client/** : contient toute la partie frontend React.

**server/** : contient les routes, les contrôleurs, les services et la logique métier.

**database/** : contient les scripts SQL de création et d'initialisation de la base de données.

**mobile-offline/** : accueillera le prototype Android consacré à la communication locale.

**docs/** : contient les documents techniques et fonctionnels du projet.

## 10. Répartition du travail en équipe

Le projet est réalisé par une équipe de quatre personnes.

| Membre | Responsabilités |
|---|---|
| Membre 1 | Frontend React : interfaces, navigation, carte et intégration visuelle. |
| Membre 2 | Backend : API, authentification, gestion des utilisateurs et sécurité. |
| Membre 3 | Système SOS : géolocalisation, notifications, Socket.IO et interventions. |
| Membre 4 | Base de données, intégration, tests et étude du prototype hors ligne. |

Les interfaces entre les modules devront être définies à l'avance afin de faciliter le travail en parallèle.

## 11. Plan de développement

Le développement sera organisé progressivement.

### Phase 1 — Mise en place de l'environnement

- Création du dépôt GitHub.
- Initialisation du frontend React.
- Initialisation du backend Node.js.
- Configuration de PostgreSQL.
- Organisation de l'arborescence.

### Phase 2 — Gestion des utilisateurs

- Inscription.
- Connexion.
- Gestion des profils.
- Gestion des rôles.
- Sécurisation des accès.

### Phase 3 — Géolocalisation

- Récupération de la position GPS.
- Affichage de la carte.
- Recherche des utilisateurs proches.
- Gestion des zones à risque.

### Phase 4 — Système SOS

- Création d'une alerte.
- Enregistrement dans la base de données.
- Recherche des utilisateurs proches.
- Distribution simultanée.
- Acceptation et refus.
- Attribution du responsable principal.
- Gestion du délai de 30 secondes et de l'escalade.

### Phase 5 — Coordination des interventions

- Suivi des interventions.
- Ajout d'assistants.
- Mise à jour des statuts.
- Notifications.
- Supervision administrative.

### Phase 6 — Fonctionnement hors ligne

- Stockage local des SOS.
- Synchronisation au retour de la connexion.
- Gestion des doublons.
- Prototype de transmission entre appareils compatibles.

### Phase 7 — Services complémentaires

- Gestion des produits.
- Commandes.
- Gestion des commerçants.
- Simulation de livraison par drone.

### Phase 8 — Tests et finalisation

- Tests fonctionnels.
- Tests d'intégration.
- Tests de sécurité.
- Tests de géolocalisation.
- Tests de perte et de retour de connexion.
- Démonstration du système.

## 12. Limites et risques techniques

| Risque | Conséquence | Mesure envisagée |
|---|---|---|
| Absence totale de réseau | Impossible de joindre directement le serveur. | Stockage local et étude du relais entre appareils. |
| GPS indisponible ou imprécis | Position incorrecte. | Conserver la précision et la dernière position connue. |
| Aucun intervenant proche | Absence de prise en charge immédiate. | Extension du rayon et alerte administrative. |
| Plusieurs acceptations simultanées | Conflit de responsabilité. | Attribution atomique du premier acceptant valide. |
| Batterie faible | Interruption possible du fonctionnement. | Réduction des opérations et sauvegarde locale. |
| Défaillance du serveur | Interruption des services connectés. | Gestion des erreurs et reprise des opérations. |
| Confidentialité des positions | Risque d'exposition des utilisateurs. | Accès contrôlé et partage limité des coordonnées exactes. |

## 13. Périmètre du MVP

Pour respecter les délais, le premier objectif est de livrer une version fonctionnelle centrée sur l'assistance.

### Fonctionnalités prioritaires

- Inscription et connexion.
- Gestion des utilisateurs.
- Géolocalisation.
- Carte interactive.
- Déclenchement du SOS.
- Recherche des personnes à proximité.
- Notification des alertes.
- Acceptation et refus.
- Désignation du responsable.
- Suivi d'une intervention.

### Fonctionnalités secondaires

- Stockage local et synchronisation des SOS.
- Déclaration de trajet.
- Vérification périodique de sécurité.
- Gestion des zones à risque.

### Évolutions futures

- Relais de SOS entre téléphones sans Internet ni GSM.
- Application Android native.
- Gestion complète des commandes.
- Simulation de livraison par drone.
- Chatbot et fonctionnalités avancées.

Le prototype hors ligne devra être évalué séparément afin de ne pas compromettre la livraison du MVP connecté.

## 14. Technologies récapitulatives

| Domaine | Technologies |
|---|---|
| Frontend | React, JavaScript, Vite |
| Navigation | React Router |
| Backend | Node.js, Express |
| Base de données | PostgreSQL, PostGIS |
| Communication temps réel | Socket.IO |
| Cartographie | Leaflet, OpenStreetMap |
| Géolocalisation | Geolocation API |
| Authentification | JWT, bcrypt |
| Stockage local | LocalStorage, IndexedDB |
| Communication hors ligne | Android natif, BLE, Wi-Fi Direct |
| Versionnement | Git, GitHub |

## 15. Conclusion

Cette plateforme vise à apporter une solution numérique aux difficultés rencontrées par les personnes qui se trouvent dans des zones isolées ou dans des situations d'urgence.

L'architecture proposée repose sur React, Node.js, PostgreSQL et Socket.IO afin de construire un système modulaire, évolutif et adapté aux besoins du projet.

Le système SOS et la coordination des interventions constituent le cœur du développement. Le fonctionnement hors ligne représente le principal défi technique et fera l'objet d'une étude et d'un prototype spécifiques.

L'objectif final est de disposer d'une plateforme fonctionnelle, capable de faciliter la demande d'assistance, la transmission des alertes et la coordination des personnes susceptibles d'intervenir.