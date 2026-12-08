FROM caddy:2-alpine
COPY public /srv/caddy/public
COPY Caddyfile /etc/caddy/Caddyfile
