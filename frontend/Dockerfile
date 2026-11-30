FROM node:22-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV VITE_API_URL=/api/afisha
ENV VITE_CDN_URL=/content/afisha

RUN npm run build

FROM busybox:1.37

COPY --from=build /app/dist/ /opt/film-dist/

CMD ["sh", "-c", "mkdir -p /site && cp -R /opt/film-dist/. /site/ && test -s /site/index.html"]
