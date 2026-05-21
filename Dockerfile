FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html robots.txt sitemap.xml /usr/share/nginx/html/
COPY favicon.svg logo.svg /usr/share/nginx/html/
COPY styles.css cavas-design.js /usr/share/nginx/html/

EXPOSE 80
