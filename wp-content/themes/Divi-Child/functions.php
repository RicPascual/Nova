<?php
// Enqueue parent theme styles and custom assets
function divi_child_enqueue_styles() {
    wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
    
    // Enqueue custom styles
    wp_enqueue_style( 'child-style', get_stylesheet_directory_uri() . '/style.css', array('parent-style'), '1.0.0' );
    
    // Use system fonts instead of Google Fonts for better performance and reliability
    // The CSS will fall back to system fonts defined in the CSS variables
    
    // Enqueue Font Awesome
    wp_enqueue_style( 'font-awesome', 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css', array(), '6.0.0' );
    
    // Enqueue custom JavaScript
    wp_enqueue_script( 'custom-js', get_stylesheet_directory_uri() . '/js/custom.js', array('jquery'), '1.0.0', true );
    
    // Localize script for AJAX
    wp_localize_script( 'custom-js', 'ajax_object', array(
        'ajax_url' => admin_url( 'admin-ajax.php' ),
        'nonce' => wp_create_nonce( 'garage_door_nonce' )
    ));
}
add_action( 'wp_enqueue_scripts', 'divi_child_enqueue_styles' );

// Add theme support for various features
function garage_door_theme_setup() {
    // Add theme support for post thumbnails
    add_theme_support( 'post-thumbnails' );
    
    // Add theme support for custom logo
    add_theme_support( 'custom-logo', array(
        'height'      => 100,
        'width'       => 300,
        'flex-height' => true,
        'flex-width'  => true,
    ));
    
    // Add theme support for HTML5 markup
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    
    // Add theme support for custom header
    add_theme_support( 'custom-header', array(
        'default-image' => '',
        'width'         => 1920,
        'height'        => 1080,
        'flex-height'   => true,
        'flex-width'    => true,
    ));
}
add_action( 'after_setup_theme', 'garage_door_theme_setup' );

// Register custom post types for services
function register_garage_door_services() {
    $labels = array(
        'name'               => 'Services',
        'singular_name'      => 'Service',
        'menu_name'          => 'Services',
        'add_new'            => 'Add New Service',
        'add_new_item'       => 'Add New Service',
        'edit_item'          => 'Edit Service',
        'new_item'           => 'New Service',
        'view_item'          => 'View Service',
        'search_items'       => 'Search Services',
        'not_found'          => 'No services found',
        'not_found_in_trash' => 'No services found in trash'
    );
    
    $args = array(
        'labels'              => $labels,
        'public'              => true,
        'publicly_queryable'  => true,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'query_var'           => true,
        'rewrite'             => array( 'slug' => 'services' ),
        'capability_type'     => 'post',
        'has_archive'         => true,
        'hierarchical'        => false,
        'menu_position'       => 5,
        'menu_icon'           => 'dashicons-admin-tools',
        'supports'            => array( 'title', 'editor', 'thumbnail', 'excerpt' )
    );
    
    register_post_type( 'garage_service', $args );
}
add_action( 'init', 'register_garage_door_services' );

// Register custom post types for testimonials
function register_testimonials() {
    $labels = array(
        'name'               => 'Testimonials',
        'singular_name'      => 'Testimonial',
        'menu_name'          => 'Testimonials',
        'add_new'            => 'Add New Testimonial',
        'add_new_item'       => 'Add New Testimonial',
        'edit_item'          => 'Edit Testimonial',
        'new_item'           => 'New Testimonial',
        'view_item'          => 'View Testimonial',
        'search_items'       => 'Search Testimonials',
        'not_found'          => 'No testimonials found',
        'not_found_in_trash' => 'No testimonials found in trash'
    );
    
    $args = array(
        'labels'              => $labels,
        'public'              => true,
        'publicly_queryable'  => true,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'query_var'           => true,
        'rewrite'             => array( 'slug' => 'testimonials' ),
        'capability_type'     => 'post',
        'has_archive'         => false,
        'hierarchical'        => false,
        'menu_position'       => 6,
        'menu_icon'           => 'dashicons-format-quote',
        'supports'            => array( 'title', 'editor', 'thumbnail' )
    );
    
    register_post_type( 'testimonial', $args );
}
add_action( 'init', 'register_testimonials' );

// Add custom meta boxes for services
function add_service_meta_boxes() {
    add_meta_box(
        'service_details',
        'Service Details',
        'service_details_callback',
        'garage_service',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'add_service_meta_boxes' );

function service_details_callback( $post ) {
    wp_nonce_field( 'save_service_details', 'service_details_nonce' );
    
    $price_range = get_post_meta( $post->ID, '_service_price_range', true );
    $duration = get_post_meta( $post->ID, '_service_duration', true );
    $emergency = get_post_meta( $post->ID, '_service_emergency', true );
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="service_price_range">Price Range</label></th>';
    echo '<td><input type="text" id="service_price_range" name="service_price_range" value="' . esc_attr( $price_range ) . '" placeholder="e.g., $150 - $300" /></td></tr>';
    echo '<tr><th><label for="service_duration">Duration</label></th>';
    echo '<td><input type="text" id="service_duration" name="service_duration" value="' . esc_attr( $duration ) . '" placeholder="e.g., 1-2 hours" /></td></tr>';
    echo '<tr><th><label for="service_emergency">Emergency Service</label></th>';
    echo '<td><input type="checkbox" id="service_emergency" name="service_emergency" value="1" ' . checked( $emergency, 1, false ) . ' /> Available 24/7</td></tr>';
    echo '</table>';
}

function save_service_details( $post_id ) {
    if ( ! isset( $_POST['service_details_nonce'] ) || ! wp_verify_nonce( $_POST['service_details_nonce'], 'save_service_details' ) ) {
        return;
    }
    
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }
    
    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }
    
    if ( isset( $_POST['service_price_range'] ) ) {
        update_post_meta( $post_id, '_service_price_range', sanitize_text_field( $_POST['service_price_range'] ) );
    }
    
    if ( isset( $_POST['service_duration'] ) ) {
        update_post_meta( $post_id, '_service_duration', sanitize_text_field( $_POST['service_duration'] ) );
    }
    
    $emergency = isset( $_POST['service_emergency'] ) ? 1 : 0;
    update_post_meta( $post_id, '_service_emergency', $emergency );
}
add_action( 'save_post', 'save_service_details' );

// Add custom meta boxes for testimonials
function add_testimonial_meta_boxes() {
    add_meta_box(
        'testimonial_details',
        'Testimonial Details',
        'testimonial_details_callback',
        'testimonial',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'add_testimonial_meta_boxes' );

function testimonial_details_callback( $post ) {
    wp_nonce_field( 'save_testimonial_details', 'testimonial_details_nonce' );
    
    $client_name = get_post_meta( $post->ID, '_client_name', true );
    $client_location = get_post_meta( $post->ID, '_client_location', true );
    $rating = get_post_meta( $post->ID, '_rating', true );
    $service_type = get_post_meta( $post->ID, '_service_type', true );
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="client_name">Client Name</label></th>';
    echo '<td><input type="text" id="client_name" name="client_name" value="' . esc_attr( $client_name ) . '" /></td></tr>';
    echo '<tr><th><label for="client_location">Location</label></th>';
    echo '<td><input type="text" id="client_location" name="client_location" value="' . esc_attr( $client_location ) . '" placeholder="e.g., Brooklyn, NY" /></td></tr>';
    echo '<tr><th><label for="rating">Rating</label></th>';
    echo '<td><select id="rating" name="rating">';
    for ( $i = 1; $i <= 5; $i++ ) {
        echo '<option value="' . $i . '"' . selected( $rating, $i, false ) . '>' . $i . ' Star' . ( $i > 1 ? 's' : '' ) . '</option>';
    }
    echo '</select></td></tr>';
    echo '<tr><th><label for="service_type">Service Type</label></th>';
    echo '<td><input type="text" id="service_type" name="service_type" value="' . esc_attr( $service_type ) . '" placeholder="e.g., Garage Door Repair" /></td></tr>';
    echo '</table>';
}

function save_testimonial_details( $post_id ) {
    if ( ! isset( $_POST['testimonial_details_nonce'] ) || ! wp_verify_nonce( $_POST['testimonial_details_nonce'], 'save_testimonial_details' ) ) {
        return;
    }
    
    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }
    
    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }
    
    if ( isset( $_POST['client_name'] ) ) {
        update_post_meta( $post_id, '_client_name', sanitize_text_field( $_POST['client_name'] ) );
    }
    
    if ( isset( $_POST['client_location'] ) ) {
        update_post_meta( $post_id, '_client_location', sanitize_text_field( $_POST['client_location'] ) );
    }
    
    if ( isset( $_POST['rating'] ) ) {
        update_post_meta( $post_id, '_rating', intval( $_POST['rating'] ) );
    }
    
    if ( isset( $_POST['service_type'] ) ) {
        update_post_meta( $post_id, '_service_type', sanitize_text_field( $_POST['service_type'] ) );
    }
}
add_action( 'save_post', 'save_testimonial_details' );

// Add shortcode for displaying services
function garage_services_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'limit' => 6,
        'emergency_only' => false
    ), $atts );
    
    $args = array(
        'post_type' => 'garage_service',
        'posts_per_page' => intval( $atts['limit'] ),
        'post_status' => 'publish'
    );
    
    if ( $atts['emergency_only'] ) {
        $args['meta_query'] = array(
            array(
                'key' => '_service_emergency',
                'value' => '1',
                'compare' => '='
            )
        );
    }
    
    $services = new WP_Query( $args );
    
    if ( ! $services->have_posts() ) {
        return '<p>No services found.</p>';
    }
    
    $output = '<div class="services-grid">';
    
    while ( $services->have_posts() ) {
        $services->the_post();
        
        $price_range = get_post_meta( get_the_ID(), '_service_price_range', true );
        $duration = get_post_meta( get_the_ID(), '_service_duration', true );
        $emergency = get_post_meta( get_the_ID(), '_service_emergency', true );
        
        $output .= '<div class="service-card">';
        
        if ( has_post_thumbnail() ) {
            $output .= '<div class="service-image">' . get_the_post_thumbnail( get_the_ID(), 'medium' ) . '</div>';
        }
        
        $output .= '<div class="service-content">';
        $output .= '<h3 class="service-title">' . get_the_title() . '</h3>';
        $output .= '<div class="service-excerpt">' . get_the_excerpt() . '</div>';
        
        if ( $price_range || $duration ) {
            $output .= '<div class="service-details">';
            if ( $price_range ) {
                $output .= '<span class="price-range"><i class="fas fa-dollar-sign"></i> ' . esc_html( $price_range ) . '</span>';
            }
            if ( $duration ) {
                $output .= '<span class="duration"><i class="fas fa-clock"></i> ' . esc_html( $duration ) . '</span>';
            }
            $output .= '</div>';
        }
        
        if ( $emergency ) {
            $output .= '<div class="emergency-badge"><i class="fas fa-exclamation-triangle"></i> 24/7 Emergency</div>';
        }
        
        $output .= '<a href="' . get_permalink() . '" class="service-link btn btn-primary">Learn More</a>';
        $output .= '</div></div>';
    }
    
    $output .= '</div>';
    
    wp_reset_postdata();
    
    return $output;
}
add_shortcode( 'garage_services', 'garage_services_shortcode' );

// Add shortcode for displaying testimonials
function garage_testimonials_shortcode( $atts ) {
    $atts = shortcode_atts( array(
        'limit' => 3
    ), $atts );
    
    $args = array(
        'post_type' => 'testimonial',
        'posts_per_page' => intval( $atts['limit'] ),
        'post_status' => 'publish',
        'orderby' => 'rand'
    );
    
    $testimonials = new WP_Query( $args );
    
    if ( ! $testimonials->have_posts() ) {
        return '<p>No testimonials found.</p>';
    }
    
    $output = '<div class="testimonials-grid">';
    
    while ( $testimonials->have_posts() ) {
        $testimonials->the_post();
        
        $client_name = get_post_meta( get_the_ID(), '_client_name', true );
        $client_location = get_post_meta( get_the_ID(), '_client_location', true );
        $rating = get_post_meta( get_the_ID(), '_rating', true );
        $service_type = get_post_meta( get_the_ID(), '_service_type', true );
        
        $output .= '<div class="testimonial-card">';
        $output .= '<div class="testimonial-content">';
        
        if ( $rating ) {
            $output .= '<div class="rating">';
            for ( $i = 1; $i <= 5; $i++ ) {
                $star_class = $i <= $rating ? 'fas' : 'far';
                $output .= '<i class="' . $star_class . ' fa-star"></i>';
            }
            $output .= '</div>';
        }
        
        $output .= '<blockquote>' . get_the_content() . '</blockquote>';
        
        if ( $client_name || $client_location || $service_type ) {
            $output .= '<div class="testimonial-meta">';
            if ( $client_name ) {
                $output .= '<strong>' . esc_html( $client_name ) . '</strong>';
            }
            if ( $client_location ) {
                $output .= '<span class="location">' . esc_html( $client_location ) . '</span>';
            }
            if ( $service_type ) {
                $output .= '<span class="service-type">' . esc_html( $service_type ) . '</span>';
            }
            $output .= '</div>';
        }
        
        $output .= '</div></div>';
    }
    
    $output .= '</div>';
    
    wp_reset_postdata();
    
    return $output;
}
add_shortcode( 'garage_testimonials', 'garage_testimonials_shortcode' );

// Add AJAX handler for contact form
function handle_contact_form_submission() {
    check_ajax_referer( 'garage_door_nonce', 'nonce' );
    
    $name = sanitize_text_field( $_POST['name'] );
    $email = sanitize_email( $_POST['email'] );
    $phone = sanitize_text_field( $_POST['phone'] );
    $service = sanitize_text_field( $_POST['service'] );
    $message = sanitize_textarea_field( $_POST['message'] );
    
    // Send email notification
    $to = get_option( 'admin_email' );
    $subject = 'New Contact Form Submission - ' . get_bloginfo( 'name' );
    $body = "Name: $name\nEmail: $email\nPhone: $phone\nService: $service\nMessage: $message";
    $headers = array( 'Content-Type: text/plain; charset=UTF-8' );
    
    $sent = wp_mail( $to, $subject, $body, $headers );
    
    if ( $sent ) {
        wp_send_json_success( array( 'message' => 'Thank you for your message. We will contact you soon!' ) );
    } else {
        wp_send_json_error( array( 'message' => 'Sorry, there was an error sending your message. Please try again.' ) );
    }
}
add_action( 'wp_ajax_contact_form_submit', 'handle_contact_form_submission' );
add_action( 'wp_ajax_nopriv_contact_form_submit', 'handle_contact_form_submission' );

// Add custom widget areas
function garage_door_widgets_init() {
    register_sidebar( array(
        'name'          => 'Footer Services',
        'id'            => 'footer-services',
        'description'   => 'Widget area for footer services section',
        'before_widget' => '<div class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ) );
    
    register_sidebar( array(
        'name'          => 'Footer Contact',
        'id'            => 'footer-contact',
        'description'   => 'Widget area for footer contact information',
        'before_widget' => '<div class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ) );
}
add_action( 'widgets_init', 'garage_door_widgets_init' );

// Add custom image sizes
function garage_door_image_sizes() {
    add_image_size( 'service-thumbnail', 400, 300, true );
    add_image_size( 'hero-image', 1920, 1080, true );
    add_image_size( 'testimonial-avatar', 80, 80, true );
}
add_action( 'after_setup_theme', 'garage_door_image_sizes' );

// Remove query strings from static resources
function remove_query_strings( $src ) {
    $parts = explode( '?', $src );
    return $parts[0];
}

// Optimize performance
function garage_door_performance_optimizations() {
    // Remove unnecessary WordPress features
    remove_action( 'wp_head', 'wp_generator' );
    remove_action( 'wp_head', 'wlwmanifest_link' );
    remove_action( 'wp_head', 'rsd_link' );
    remove_action( 'wp_head', 'wp_shortlink_wp_head' );
    
    // Disable emoji scripts
    remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
    remove_action( 'wp_print_styles', 'print_emoji_styles' );
    
    // Add filters for removing query strings
    add_filter( 'script_loader_src', 'remove_query_strings', 15, 1 );
    add_filter( 'style_loader_src', 'remove_query_strings', 15, 1 );
}
add_action( 'init', 'garage_door_performance_optimizations' );

// Add security headers
function garage_door_security_headers() {
    if ( !headers_sent() ) {
        header( 'X-Content-Type-Options: nosniff' );
        header( 'X-Frame-Options: SAMEORIGIN' );
        header( 'X-XSS-Protection: 1; mode=block' );
        header( 'Referrer-Policy: strict-origin-when-cross-origin' );
    }
}
add_action( 'init', 'garage_door_security_headers', 1 );
 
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
