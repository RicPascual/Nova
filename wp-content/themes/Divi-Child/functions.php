<?php
function divi__child_theme_enqueue_styles() {
    wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
}
add_action( 'wp_enqueue_scripts', 'divi__child_theme_enqueue_styles' );
 
add_action( 'acf/init', 'set_acf_settings' );
function set_acf_settings() {
    acf_update_setting( 'enable_shortcode', true );
}

add_filter('acf/shortcode/allow_in_block_themes_outside_content', '__return_true');


function acf_map_url_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'field'   => 'map_url', 
        'default' => 'https://www.google.com/maps?ll=34.0522,-118.2437&z=11&t=m&hl=en&output=embed' // default Los Angeles
    ), $atts, 'acf_map_url' );

    $map_url = get_field( $atts['field'] );

    if( empty($map_url) ) {
        $map_url = $atts['default'];
    }

    return "<iframe 
                width='600' 
                height='450' 
                style='border:0' 
                loading='lazy' 
                allowfullscreen 
                referrerpolicy='no-referrer-when-downgrade' 
                src='" . esc_url($map_url) . "'>
            </iframe>";
}
add_shortcode( 'acf_map_url', 'acf_map_url_shortcode' ); 

add_filter('wp_get_attachment_image_attributes', function ($attr, $attachment, $size) {
    if (!empty($attr['alt'])) return $attr;

    $post_id = get_the_ID();
    if (!$post_id || !function_exists('get_fields')) return $attr;

    $fields = get_fields($post_id);
    if (!$fields) return $attr;

    $found_alt = '';

    $stack = [$fields];
    while ($stack && $found_alt === '') {
        $current = array_pop($stack);

        foreach ($current as $value) {
            if (is_array($value) && isset($value['ID']) && (int)$value['ID'] === (int)$attachment->ID) {
                if (!empty($value['alt'])) {
                    $found_alt = trim(wp_strip_all_tags($value['alt']));
                    break;
                } elseif (!empty($value['title'])) {
                    $found_alt = trim(wp_strip_all_tags($value['title']));
                    break;
                }
            } elseif (is_array($value)) {
                $stack[] = $value;
            }
        }
    }

    if ($found_alt === '') {
        $found_alt = get_the_title($post_id);
    }

    $attr['alt'] = $found_alt;
    return $attr;
}, 10, 3);

add_action('admin_head', function () {
    echo '<style>
        .updated.fade p:has(a[href*="woo-options-da"]) {
            display: none !important;
        }
    </style>';
});

// Load custom schema logic
require_once get_stylesheet_directory() . '/custom-schema.php';
