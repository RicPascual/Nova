<?php
// Custom JSON-LD schema injection for Services and City pages

add_action('wp_head', 'inject_custom_schema');

function inject_custom_schema() {
    // SERVICE PAGES (CPT: service)
    if (is_singular('service')) {
        $service_name        = get_field('service_name') ?: get_the_title();
        $service_description = get_field('service_description') ?: get_the_excerpt();
        $service_brand       = 'United Garage Doors';
        $service_area        = 'United States';

        $schema = [
            "@context"    => "https://schema.org",
            "@type"       => "Service",
            "name"        => $service_name,
            "description" => $service_description,
            "brand"       => [
                "@type" => "Brand",
                "name"  => $service_brand
            ],
            "areaServed"  => $service_area
        ];

        echo '<script type="application/ld+json">' .
            wp_json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) .
            '</script>';
    }

    // CITY PAGES (CPT: city)
    if (is_singular('city')) {
        $nap = get_field('nap_block'); // returns array if group field is set

        $business_name   = $nap['business_name'] ?: 'United Garage Doors';
        $business_addr   = $nap['address_lines'] ?: '';
        $opening_hours   = $nap['opening_hours'] ?: '';

        $schema = [
            "@context" => "https://schema.org",
            "@type"    => "LocalBusiness",
            "name"     => $business_name,
            "address"  => [
                "@type"         => "PostalAddress",
                "streetAddress" => $business_addr,
                "addressCountry"=> "US"
            ],
            "url"          => get_permalink()
        ];

        if (!empty($opening_hours)) {
            $schema["openingHours"] = $opening_hours;
        }

        echo '<script type="application/ld+json">' .
            wp_json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) .
            '</script>';
    }
}
