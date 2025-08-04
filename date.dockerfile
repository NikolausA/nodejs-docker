FROM node:20-alpine3.22

COPY . .

RUN npm ci

CMD ["node", "date-service.js"]