# FROM node:24-alpine

# ENV MONGO_DB_USERNAME=admin \
# MONGO_DB_PWD=password

# RUN mkdir -p /home/app

# COPY . /home/app

# CMD ["node", "server.js"]




FROM node:24-alpine

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PWD=password

WORKDIR /home/app

COPY . .

CMD ["node", "server.js"]