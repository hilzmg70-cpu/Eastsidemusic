
<?php
// Register Track & Artist post types
add_action('init', function () {
  register_post_type('track', [
    'label' => 'Tracks',
    'public' => true,
    'show_in_rest' => true,
    'supports' => ['title','editor','thumbnail'],
  ]);

  register_post_type('artist', [
    'label' => 'Artists',
    'public' => true,
    'show_in_rest' => true,
    'supports' => ['title','editor','thumbnail'],
  ]);
});

// Expose download count
add_action('rest_api_init', function () {
  register_rest_field('track', 'downloads', [
    'get_callback' => function ($post) {
      return get_post_meta($post['id'], '_download_count', true);
    }
  ]);
});
