# ETNAir — Airbnb Rework (ETNA)

ETNAir est un site de type Airbnb (plateforme de location de logements) retravaillé par nos soins, élèves de l’ETNA. Le projet couvre l’ensemble de la chaîne technique : modélisation de base de données, mise en place d’une API backend, conteneurisation Docker, déploiement sur Kubernetes, CI/CD, stockage d’images, et développement d’un frontend moderne.

---

## Sommaire

- Présentation du projet
- Stack technique
- Démarrage rapide (Docker Compose)
- Variables d’environnement

---

## Présentation du projet

ETNAir simule une plateforme de location de logements. Les utilisateurs peuvent s’inscrire/se connecter, consulter des annonces, créer des annonces (pour les propriétaires), réserver un logement, et gérer leur profil. Le projet a été structuré en plusieurs étapes (IDV et ISR) afin de couvrir les compétences backend, réseau/infrastructure, et frontend.

---

## Stack technique

- Base de données : PostgreSQL
- Backend : Node.js + Express
- ORM : Prisma
- Authentification : JWT + bcrypt
- Documentation API : Swagger
- Tests : Jest + Supertest
- Données fictives : Faker.js
- Conteneurisation : Docker + Docker Compose
- Orchestration : Kubernetes
- Gestion : Portainer
- Reverse proxy / Ingress : NGINX

---

## Démarrage rapide (Docker Compose)

- npm install
- docker compose up -d --build
  OU
- npm install
- npx prisma studio (Bdd)
- npm run dev (API)
- npm run dev (Front)

---

## Variables d’environnement

Front : URL de l'API
Back : URL de la Bdd + la clé JWT + expiration du token et clé OVH pour le systeme de fichier
