# Dockerfile
FROM php:8.2-fpm


# Système + extensions PHP nécessaires à Laravel (ajuste selon tes besoins)
RUN apt-get update && apt-get install -y \
    git curl zip unzip libpng-dev libjpeg-dev libfreetype6-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd pdo pdo_mysql

# Composer (depuis l'image officielle)
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www

# Astuce dev: on ne copie pas le code ici, on montera le projet en volume
# => pas besoin de reconstruire l'image à chaque changement.

# Port d'écoute PHP-FPM (interne)
EXPOSE 9000

CMD ["php-fpm"]
