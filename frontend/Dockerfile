FROM node:23-alpine

WORKDIR /app

# Install deps
COPY package.json package-lock.json* ./

RUN npm install

# Copy source
COPY . .

# Expose the port where the Vite development server will run
EXPOSE 8080

CMD [ "npm", "run", "dev" ]

#RUN npm install

#RUN npm i -g serve

#COPY . .

#RUN npm run build

#EXPOSE 3000

#CMD [ "serve", "-s", "dist" ]