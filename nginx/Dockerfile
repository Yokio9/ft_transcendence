FROM nginx:alpine

RUN apk add --no-cache openssl

WORKDIR /etc/nginx/ssl
RUN openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout key.pem -out cert.pem \
  -subj "/CN=localhost"

COPY conf/nginx.conf /etc/nginx/nginx.conf
