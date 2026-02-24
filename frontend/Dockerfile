FROM node:20-alpine

WORKDIR /app

ENV NPM_CONFIG_UPDATE_NOTIFIER=false

COPY package.json ./
RUN npm install --legacy-peer-deps

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
