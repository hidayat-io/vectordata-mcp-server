FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install --include=dev --audit=false

COPY . ./
RUN npm run build

FROM node:22-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev --omit=optional --audit=false && npm cache clean --force

COPY --from=builder /app/dist ./dist
COPY LICENSE README.md ./

ENTRYPOINT ["node", "dist/cli.js"]
