FROM node:26-alpine
RUN apk add --no-cache \
    git \
    ffmpeg \
    libwebp-tools \
    python3 \
    make \
    g++
ADD https://codeload.github.com/Davy7000/SYNAPSE-X/tar.gz/refs/heads/main /tmp/main.tar.gz
RUN git clone --depth 1 -b main https://github.com/Davy7000/SYNAPSE-X /rgnk
WORKDIR /rgnk
RUN mkdir -p temp
ENV TZ=africa/lagos
RUN npm install -g --force yarn pm2
RUN yarn install
CMD ["npm", "start"]