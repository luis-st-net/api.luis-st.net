# Build image with:
#  docker buildx build --load --platform linux/arm64 -t rest-api:latest .
# Save image with:
#  docker save -o D:\Programmieren\Docker\Images\Rest-API\rest-api-<version>.tar <image>
# Load image with:
#  docker load -i rest-api-<version>.tar
# Retag image with:
#  docker tag <image> rest-api:<version>
# Run image with:
#  docker run -d -p 3003:3000 --name rest-api rest-api:<version>
FROM node:21-alpine

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

RUN npm run build
RUN npm prune --omit=dev

EXPOSE 3000

ENV MODE production
ENV PORT 3000
ENV HOST 0.0.0.0

CMD ["npm", "run", "run"]