FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# The userCard remote will be available at /app/public/userCard via volume mount
RUN mkdir -p public/userCard
RUN npm run build

FROM node:18-alpine
WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/dist /app/dist
RUN mkdir -p /app/dist/userCard

EXPOSE 3000

CMD ["serve", "-s", "dist", "-l", "3000"]