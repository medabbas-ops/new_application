# Utiliser Nginx comme serveur pour servir l'application
FROM nginx:alpine

# Copier tous les fichiers dans le répertoire Nginx
COPY . /usr/share/nginx/html

# Exposer le port 80
EXPOSE 80

