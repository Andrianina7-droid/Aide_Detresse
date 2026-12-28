# RAPPORT GÉNÉRAL DU PROJET
## Plateforme d'assistance et de secours en zones isolées

**Version :** 1.0 – Document de cadrage  
**Équipe :** 4 membres  
**État actuel :** Phase de conception fonctionnelle et technique

---

# 1. Présentation générale du projet

Le projet consiste à développer une plateforme numérique d'assistance permettant aux personnes en difficulté de demander de l'aide et de faciliter la mise en relation avec des personnes susceptibles d'intervenir.

La solution vise particulièrement les zones isolées, dans lesquelles la couverture Internet et le réseau téléphonique peuvent être faibles ou inexistants.

L'idée principale est de proposer un système capable de gérer les demandes d'assistance, de transmettre les alertes, de localiser les personnes en difficulté et de coordonner les interventions.

Une difficulté essentielle du projet est la transmission d'un SOS lorsqu'un utilisateur ne dispose d'aucune connexion Internet ou GSM.

Le projet cherche donc à associer un système classique de gestion des alertes à un mécanisme de communication locale entre téléphones.

# 2. Problématique

Dans certaines zones, une personne victime d'un accident ou confrontée à une situation dangereuse peut avoir des difficultés à contacter les secours.

Les problèmes rencontrés sont notamment :

- L'absence de connexion Internet.
- L'absence de couverture du réseau GSM.
- L'éloignement des services de secours.
- Le manque d'informations précises sur la position de la victime.
- La difficulté à trouver rapidement des personnes pouvant intervenir.
- L'absence de coordination entre les personnes qui souhaitent aider.

**Problématique principale :**

Comment concevoir une plateforme permettant à une personne en difficulté de transmettre une demande d'assistance, même dans une zone sans réseau, et de faciliter la coordination des personnes susceptibles de lui porter secours ?

# 3. Objectifs du projet

## 3.1 Objectif général

Concevoir une plateforme d'assistance permettant de faciliter la transmission des alertes, la localisation des personnes en difficulté et la coordination des interventions.

## 3.2 Objectifs spécifiques

- Permettre aux utilisateurs de déclencher une alerte SOS.
- Localiser les personnes en difficulté grâce au GPS.
- Informer les utilisateurs proches d'une situation d'urgence.
- Permettre à plusieurs personnes de participer à une intervention.
- Assurer le suivi de l'état des alertes.
- Étudier un mécanisme de transmission des SOS sans Internet.
- Permettre aux administrateurs de surveiller les alertes.
- Faciliter l'accès à certains produits de première nécessité dans les zones isolées.

# 4. Utilisateurs et acteurs du système

La plateforme prévoit cinq catégories d'acteurs.

| Acteur | Rôle |
|---|---|
| Utilisateur | Déclenche une alerte, consulte la carte et demande de l'assistance. |
| Secouriste / intervenant | Reçoit les alertes, accepte une intervention et aide la victime. |
| Institution médicale | Peut recevoir ou traiter certaines demandes d'assistance médicale. |
| Commerçant | Propose des produits et traite les commandes. |
| Administrateur | Surveille les activités, les alertes et les utilisateurs. |

Le système lui-même constitue également un acteur technique : il enregistre les informations, distribue les alertes et gère les notifications.

# 5. Fonctionnalités du projet

Le périmètre fonctionnel a été organisé en plusieurs étapes.

## 5.1 Gestion des comptes et des utilisateurs

- Création d'un compte.
- Connexion et déconnexion.
- Gestion des rôles.
- Gestion des informations personnelles.
- Gestion des autorisations de localisation.

## 5.2 Cartographie et géolocalisation

- Affichage d'une carte.
- Localisation GPS de l'utilisateur.
- Affichage des zones à risque.
- Signalement des zones dangereuses.
- Avertissement lorsqu'un utilisateur entre dans une zone à risque.

## 5.3 Système d'alerte SOS

C'est l'une des fonctionnalités principales.

L'utilisateur peut déclencher une alerte en cas de problème.

L'alerte contient notamment :

- Un identifiant unique.
- Un identifiant utilisateur ou pseudonyme.
- La position GPS.
- La précision de la position.
- La date et l'heure.
- Le type d'urgence.
- Une description de la situation.
- Le statut de l'alerte.

Les personnes proches peuvent recevoir l'alerte et décider d'intervenir.

## 5.4 Gestion des interventions

- Réception des alertes.
- Acceptation ou refus d'une intervention.
- Désignation d'un responsable principal.
- Possibilité de rejoindre une intervention comme assistant.
- Suivi du statut de l'intervention.
- Intervention de l'administrateur lorsqu'aucune personne ne répond.

## 5.5 Assistance en zone sans réseau

Cette fonctionnalité constitue le principal défi technique du projet.

Le système doit pouvoir conserver une demande SOS sur le téléphone et étudier la possibilité de la transmettre à d'autres appareils à proximité.

Le mécanisme envisagé repose sur une communication locale entre téléphones, suivie d'une retransmission jusqu'à un appareil disposant d'une connexion.

## 5.6 Gestion des déplacements

- Déclaration d'un trajet.
- Enregistrement de la destination.
- Détection d'un retard par rapport à l'heure prévue.
- Vérification périodique de la sécurité de l'utilisateur.
- Déclenchement d'une alerte si l'utilisateur ne répond pas.

## 5.7 Commandes et produits de première nécessité

La plateforme prévoit également un espace permettant aux commerçants de proposer des produits.

Les fonctionnalités envisagées sont :

- Consultation des produits.
- Création d'une commande.
- Traitement de la commande par le commerçant.
- Simulation d'un acheminement par drone.
- Confirmation de la réception par l'utilisateur.

## 5.8 Fonctionnalités complémentaires

Les fonctionnalités suivantes ont été prévues comme bonus :

- Signalement des dangers.
- Partage de localisation avec consentement.
- Demande d'assistance médicale.
- Chatbot d'assistance.
- Notifications en temps réel.

# 6. Organisation des User Stories

Le périmètre fonctionnel a déjà été décomposé en 24 User Stories.

| Étape | User Stories | Contenu |
|---|---|---|
| Étape 1 | US-01 à US-05 | Comptes, carte, GPS et zones à risque |
| Étape 2 | US-06 à US-10 | SOS, réception des alertes et interventions |
| Étape 3 | US-11 à US-14 | Fonctionnement hors réseau et suivi des déplacements |
| Étape 4 | US-15 à US-19 | Produits, commandes et simulation de livraison |
| Bonus | US-20 à US-24 | Signalements, partage de position, assistance médicale, chatbot et alertes |

La première démonstration doit prioritairement porter sur la gestion des SOS et des interventions.

# 7. Fonctionnement détaillé du système SOS

Nous avons déjà défini plusieurs règles de fonctionnement.

## 7.1 Déclenchement

Lorsqu'une personne rencontre une situation d'urgence, elle déclenche un SOS depuis son application.

Le système crée une alerte avec un identifiant unique et les informations disponibles.

## 7.2 Transmission et distribution

Lorsque le serveur reçoit le SOS, il le distribue simultanément aux utilisateurs enregistrés situés dans un rayon initial de 10 km.

Tous les utilisateurs proches peuvent recevoir l'alerte, sans obligation d'avoir préalablement activé un statut de disponibilité.

## 7.3 Confidentialité de la localisation

Avant l'acceptation, les destinataires reçoivent une localisation approximative.

Après l'acceptation, la position exacte est communiquée au responsable principal.

Les autres destinataires ne reçoivent pas automatiquement cette position exacte.

## 7.4 Délai de réponse

Le délai de réponse retenu est de 30 secondes.

Lorsqu'une personne accepte, elle devient immédiatement le responsable principal.

Le système ne doit pas attendre la fin des 30 secondes pour confirmer une acceptation valide.

Si aucune personne n'accepte :

- Le rayon de recherche passe de 10 km à 20 km.
- Les nouveaux utilisateurs de cette zone sont alertés.
- L'administrateur est également averti.

## 7.5 Intervention collective

Une seule personne est désignée comme responsable principal.

Cependant, d'autres utilisateurs peuvent proposer leur aide et rejoindre l'intervention avec l'accord du responsable.

L'objectif est d'éviter qu'une seule personne doive nécessairement gérer toute la situation.

# 8. Communication et transmission des informations

La communication constitue une partie fondamentale de la plateforme.

Nous devons distinguer deux situations.

## 8.1 Situation avec Internet

Le fonctionnement envisagé est le suivant :

1. L'utilisateur déclenche un SOS.
2. L'application transmet l'alerte au serveur.
3. Le serveur enregistre les informations.
4. Le serveur identifie les utilisateurs proches.
5. Les alertes sont distribuées simultanément.
6. Les destinataires acceptent ou refusent.
7. Le serveur désigne le premier intervenant qui accepte.
8. Les autres personnes sont informées de la prise en charge.

## 8.2 Situation sans Internet ni GSM

Le fonctionnement envisagé est basé sur un réseau de relais entre téléphones.

Exemple :

- Le téléphone A déclenche un SOS.
- Le téléphone B reçoit et conserve le message.
- Le téléphone C reçoit le message retransmis par B.
- Le téléphone D retrouve une connexion Internet.
- Le téléphone D transmet le SOS au serveur.

Ce mécanisme est appelé **Store-and-Forward**.

Il permet de conserver un message et de le retransmettre lorsqu'une occasion de communication se présente.

Il faut cependant préciser qu'une telle transmission ne garantit pas la livraison : elle dépend de la présence d'appareils compatibles, de leur proximité, de leur fonctionnement et de l'existence éventuelle d'un chemin vers Internet.

## 8.3 Informations échangées

Chaque message SOS devra comporter un identifiant unique pour éviter les doublons.

Les informations envisagées sont :

- ID du SOS.
- Identifiant de l'émetteur.
- Coordonnées GPS.
- Précision GPS.
- Date et heure.
- Nature de l'urgence.
- Description.
- Niveau de batterie, si disponible.
- Statut de transmission.

Le protocole devra également gérer les accusés de réception, les retransmissions et les mises à jour de statut.

# 9. Architecture technique envisagée

Les technologies suivantes correspondent aux pistes de travail discutées. Elles ne constituent pas encore une architecture définitivement validée.

## 9.1 Front-end

**React et JavaScript**

Responsabilités :

- Interface utilisateur.
- Tableau de bord.
- Carte.
- Gestion des SOS.
- Affichage des notifications.
- Interface commerçant et administrateur.

Une PWA peut être étudiée pour permettre l'installation sur téléphone et certaines fonctionnalités hors ligne.

## 9.2 Back-end

**Node.js et Express**

Responsabilités :

- Gestion des utilisateurs.
- Authentification.
- Gestion des SOS.
- Gestion des interventions.
- Distribution des alertes.
- Gestion des commandes.
- Communication avec la base de données.

## 9.3 Base de données

**PostgreSQL et PostGIS**

PostgreSQL permettra de stocker les utilisateurs, les alertes, les interventions et les commandes.

PostGIS permettra de gérer les données géographiques et les recherches de proximité.

## 9.4 Communication temps réel

**Socket.IO**

Cette technologie est envisagée pour les échanges en temps réel entre le serveur et les applications connectées.

Elle peut notamment servir à transmettre les nouvelles alertes, les acceptations et les changements de statut.

## 9.5 Cartographie

**Leaflet et OpenStreetMap**

Ces outils sont envisagés pour afficher les cartes, les positions et les zones à risque.

## 9.6 Communication hors réseau

Cette partie doit encore faire l'objet d'une étude technique.

Les pistes envisagées comprennent :

- Bluetooth Low Energy (BLE).
- Wi-Fi Direct ou technologies locales équivalentes.
- Développement Android natif ou modules natifs.
- Réseau de relais entre téléphones.

Une PWA seule ne permet pas de garantir un fonctionnement fiable du relais en arrière-plan lorsque l'application est fermée ou que le téléphone est verrouillé.

Une application Android native ou une couche native spécialisée pourrait donc être nécessaire pour expérimenter cette fonctionnalité.

# 10. Architecture logique simplifiée

Le système peut être organisé autour des composants suivants :

**Application utilisateur**
- Interface React.
- Géolocalisation.
- Gestion des alertes.
- Stockage local.
- Couche de communication locale à étudier.

**Serveur**
- API REST avec Express.
- Gestion des utilisateurs.
- Gestion des SOS.
- Gestion des interventions.
- Gestion des commandes.
- Service de notifications et de communication temps réel.

**Base de données**
- Utilisateurs.
- Rôles.
- Positions.
- Alertes.
- Interventions.
- Produits.
- Commandes.
- Historique.

**Services externes**
- Cartographie OpenStreetMap.
- GPS du téléphone.
- Notifications.
- Éventuellement des services de communication complémentaires.

# 11. Sécurité et confidentialité

La plateforme manipule des données potentiellement sensibles, notamment les positions GPS et les demandes d'assistance.

Les mesures suivantes devront être étudiées et mises en place :

- Authentification des utilisateurs.
- Gestion des rôles et des permissions.
- Protection des mots de passe.
- Limitation de l'accès aux coordonnées exactes.
- Consentement au partage de localisation.
- Chiffrement des communications.
- Validation des données reçues.
- Protection contre les fausses alertes.
- Historique des interventions.
- Expiration des données de localisation lorsque leur conservation n'est plus nécessaire.

# 12. Limites et risques du projet

## 12.1 Risques techniques

- Absence totale de réseau et de relais disponibles.
- Incompatibilité entre certains téléphones.
- Limites du fonctionnement en arrière-plan.
- Précision GPS insuffisante dans certaines zones.
- Consommation de batterie.
- Difficulté à garantir la livraison d'un SOS.

## 12.2 Risques organisationnels

- Répartition inégale du travail.
- Manque de temps.
- Complexité de certaines fonctionnalités.
- Difficulté à tester le fonctionnement dans des conditions réelles.

## 12.3 Risques liés aux interventions

- Fausses alertes.
- Plusieurs personnes qui acceptent simultanément.
- Absence de réponse des destinataires.
- Intervenant qui accepte puis devient indisponible.
- Difficulté à coordonner plusieurs personnes.

Ces risques doivent être pris en compte dès la conception.

# 13. Périmètre recommandé pour le premier prototype

Compte tenu de la complexité du projet et du temps disponible, il est nécessaire de réduire le périmètre initial.

Le premier prototype devrait démontrer :

1. La création et la connexion d'un utilisateur.
2. La géolocalisation.
3. Le déclenchement d'un SOS.
4. L'enregistrement de l'alerte.
5. La notification des utilisateurs proches.
6. L'acceptation et le refus d'une alerte.
7. La désignation d'un responsable principal.
8. La possibilité de rejoindre une intervention comme assistant.
9. L'intervention de l'administrateur en cas d'absence de réponse.
10. La conservation locale d'un SOS lorsque la connexion est perdue.

Le véritable relais entre téléphones peut être traité comme un prototype technique distinct, puis intégré lorsque sa faisabilité est démontrée.

La simulation d'un relais ne devra jamais être présentée comme une transmission réelle hors réseau.

# 14. Plan de réalisation proposé

| Phase | Travail |
|---|---|
| Phase 1 | Finalisation du cahier des charges et de l'architecture |
| Phase 2 | Création de la base de données et du serveur |
| Phase 3 | Développement des interfaces React |
| Phase 4 | Développement du système SOS |
| Phase 5 | Gestion des interventions et des notifications |
| Phase 6 | Expérimentation du fonctionnement hors réseau |
| Phase 7 | Tests, corrections et préparation de la démonstration |

Il faudra répartir les tâches entre les quatre membres de l'équipe, avec une personne responsable de chaque grand bloc et une intégration régulière.

# 15. État actuel du projet

À ce stade, les éléments suivants ont été travaillés :

**Éléments conçus :**
- Présentation générale du projet.
- Problématique.
- Objectifs.
- Acteurs.
- Organisation des 24 User Stories.
- Fonctionnalités principales.
- Règles de gestion des SOS.
- Principes de communication.
- Pistes technologiques.

**Éléments non encore réalisés ou non validés :**
- Architecture technique définitive.
- Schéma détaillé de la base de données.
- API du serveur.
- Interfaces de l'application.
- Système de notification fonctionnel.
- Mécanisme réel de relais hors réseau.
- Tests techniques.
- Prototype intégré.

# 16. Conclusion

Ce projet propose une plateforme d'assistance qui vise à améliorer la transmission des alertes et la coordination des interventions, particulièrement dans les zones isolées.

Sa principale difficulté technique réside dans la communication lorsque les réseaux traditionnels sont indisponibles.

La solution envisagée associe une plateforme connectée classique à un mécanisme potentiel de transmission locale entre téléphones.

Pour assurer la réussite du projet, il est essentiel de privilégier une première version fonctionnelle centrée sur le système SOS et la coordination des secours, tout en développant progressivement les fonctionnalités plus complexes.

**La priorité est désormais de transformer les décisions de conception en un prototype concret, testable et présentable.**