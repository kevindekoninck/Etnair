# Dockerfile
FROM node:20-alpine

# Crée le dossier app dans le container
WORKDIR /app

# Copie package.json et package-lock.json
COPY package*.json ./

COPY prisma ./prisma

# Installe les dépendances
RUN npm install

# Copie tout le reste (y compris prisma/)
COPY src ./src
COPY prisma.config.ts .



# Expose le port
EXPOSE 3000

# Commande de lancement
CMD ["npm", "run", "start"]
