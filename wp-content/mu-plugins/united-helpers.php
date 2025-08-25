<?php
/**
 * Plugin Name: United Helpers
 * Description: Dynamic shortcodes and helpers for city/service context.
 * Author: Your Name
 */

// Exit if accessed directly
if ( ! defined( 'ABSPATH' ) ) exit;

/**
 * [united_phone default="+1-800-000-0000"]
 */
function united_phone_shortcode( $atts ) {
    $atts = shortcode_atts( [
        'default' => '+1-800-000-0000',
    ], $atts, 'united_phone' );

    $phone = $atts['default'];

    // Example: if city is set via taxonomy or custom field
    if ( is_singular('city') ) {
        $city_id = get_the_ID();
        $city_phone = get_post_meta( $city_id, 'city_phone', true );
        if ( $city_phone ) {
            $phone = $city_phone;
        }
    }

    return esc_html( $phone );
}
add_shortcode( 'united_phone', 'united_phone_shortcode' );

/**
 * [united_city]
 */
function united_city_shortcode() {
    if ( is_singular('city') ) {
        return esc_html( get_the_title() );
    }

    // Example: if page has a city assigned via taxonomy
    $terms = get_the_terms( get_the_ID(), 'city' );
    if ( $terms && ! is_wp_error( $terms ) ) {
        return esc_html( $terms[0]->name );
    }

    return '';
}
add_shortcode( 'united_city', 'united_city_shortcode' );

/**
 * [united_service_grid count="6"]
 */
function united_service_grid_shortcode( $atts ) {
    $atts = shortcode_atts( [
        'count' => 6,
    ], $atts, 'united_service_grid' );

    $query = new WP_Query([
        'post_type'      => 'service',
        'posts_per_page' => intval( $atts['count'] ),
    ]);

    if ( ! $query->have_posts() ) {
        return '';
    }

    ob_start();
    echo '<div class="united-service-grid">';

    while ( $query->have_posts() ) {
        $query->the_post();
        ?>
        <div class="service-card">
            <a href="<?php the_permalink(); ?>">
                <?php if ( has_post_thumbnail() ) : ?>
                    <div class="service-thumb"><?php the_post_thumbnail( 'medium' ); ?></div>
                <?php endif; ?>
                <h3 class="service-title"><?php the_title(); ?></h3>
            </a>
        </div>
        <?php
    }

    echo '</div>';
    wp_reset_postdata();

    return ob_get_clean();
}
add_shortcode( 'united_service_grid', 'united_service_grid_shortcode' );
