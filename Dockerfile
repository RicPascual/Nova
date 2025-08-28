# Start from official WordPress image
FROM wordpress:6.8.2-php8.2-apache

# Set working directory
WORKDIR /var/www/html

# Copy PHP config override
COPY php-config/uploads.ini /usr/local/etc/php/conf.d/uploads.ini

# Install WP-CLI
RUN curl -O https://raw.githubusercontent.com/wp-cli/builds/gh-pages/phar/wp-cli.phar && \
    chmod +x wp-cli.phar && \
    mv wp-cli.phar /usr/local/bin/wp

# Install MySQL client for WP-CLI to check DB
RUN apt-get update && \
    apt-get install -y default-mysql-client && \
    rm -rf /var/lib/apt/lists/*

# Set proper permissions (for WordPress files, Apache can write)
RUN chown -R www-data:www-data /var/www/html

# Copy entrypoint script to handle download & install at container start
COPY docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Use the entrypoint script
ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["apache2-foreground"]
