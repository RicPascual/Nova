#!/bin/bash
set -e

# Download WordPress if not already present 
echo "Downloading WordPress..."
wp core download --allow-root  --force

# Wait for database
until wp db check --allow-root --quiet --skip-ssl; do
  echo "Waiting for database..."
  sleep 3
done

# Install WordPress if not installed 
wp core install --allow-root \
    --url="http://localhost:8080" \
    --title="WordPress" \
    --admin_user="admin" \
    --admin_password="admin" \
    --admin_email="admin@example.com"
echo "WordPress installed successfully" 

# Start Apache
exec "$@"
