# Start from official WordPress image
FROM wordpress:6.8.2-php8.2-apache

WORKDIR /var/www/html

# Copy PHP config override
COPY php-config/uploads.ini /usr/local/etc/php/conf.d/uploads.ini

# Install WP-CLI
RUN curl -O https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar && \
    chmod +x wp-cli.phar && \
    mv wp-cli.phar /usr/local/bin/wp

# Only download core if missing
RUN [ ! -d wp-admin ] && wp core download --allow-root --force || true

# Set proper permissions
RUN chown -R www-data:www-data /var/www/html
