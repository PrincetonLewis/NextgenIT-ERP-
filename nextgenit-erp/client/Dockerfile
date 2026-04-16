FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production
COPY . .
EXPOSE 5173
CMD ["npx","vite","preview","--port", "5173","--strictPort"]
