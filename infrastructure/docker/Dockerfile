FROM mcr.microsoft.com/playwright:v1.65.2-noble
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run typecheck
ENV BASE_URL=https://demowebshop.tricentis.com
CMD ["npm","test"]
