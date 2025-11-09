<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <?php
wp_head();
?>
</head>

<body>

<header class="site-header">
  <div class="container">
    <div class="header-inner">
      <div class="site-logo">
        <a href="<?= home_url(); ?>">Panther</a>
      </div>

      <button class="burger" aria-label="Otwórz menu" aria-expanded="false">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <nav class="main-nav">
        <?php
          wp_nav_menu([
            'menu' => 'primary',
            'container' => '',
            'theme_location' => 'primary',
            'items_wrap' => '<ul class="nav-menu">%3$s</ul>',
          ]);
        ?>
      </nav>
    </div>
  </div>
</header>


<div class="main-wrapper">
    <header class="page-title theme-bg-light text-center gradient py-5">
        <h1 class="heading"><?php the_title(); ?></h1>
    </header>
