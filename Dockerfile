FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY src ./src
COPY public ./public
COPY database ./database
RUN npm install --omit=dev
EXPOSE 4173
CMD ["node", "server.js"]
