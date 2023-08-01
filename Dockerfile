# syntax=docker/dockerfile:1.4

FROM node

# Create app directory
WORKDIR /usr/src/app

COPY package.json /usr/src/app/package.json
COPY package-lock.json /usr/src/app/package-lock.json

RUN npm ci
RUN npm install -g nodemon

COPY . /usr/src/app

EXPOSE 3005

CMD [ "npm", "run", "dev" ]

RUN <<EOF
apt-get update # dev-envs
apt-get install -y --no-install-recommends git #dev-envs
useradd -s /bin/bash -m vscode
groupadd docker
usermod -aG docker vscode
EOF
# install Docker tools (cli, buildx, compose)
COPY --from=gloursdocker/docker / /
CMD [ "npm", "run", "dev" ]