// Production-ready Shopify Online Store 2.0 Theme Source Code Registry
export const SHOPIFY_THEME_CODE: Record<string, { path: string; language: string; content: string }> = {
  theme_liquid: {
    path: "layout/theme.liquid",
    language: "liquid",
    content: `<!doctype html>
<html class="no-js" lang="{{ request.locale.iso_code }}">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="theme-color" content="{{ settings.color_accent }}">
    <link rel="canonical" href="{{ canonical_url }}">
    
    {%- if settings.favicon != blank -%}
      <link rel="icon" type="image/png" href="{{ settings.favicon | image_url: width: 32, height: 32 }}">
    {%- endif -%}

    <title>
      {{ page_title }}
      {%- if current_tags -%} &ndash; tagged "{{ current_tags | join: ', ' }}"{%- endif -%}
      {%- if current_page != 1 -%} &ndash; Page {{ current_page }}{%- endif -%}
      {%- unless page_title contains shop.name -%} &ndash; {{ shop.name }}{%- endunless -%}
    </title>

    {% if page_description %}
      <meta name="description" content="{{ page_description | escape }}">
    {% endif %}

    {% render 'meta-tags' %}

    <script src="{{ 'constants.js' | asset_url }}" defer="defer"></script>
    <script src="{{ 'pubsub.js' | asset_url }}" defer="defer"></script>
    <script src="{{ 'global.js' | asset_url }}" defer="defer"></script>

    {{ content_for_header }}

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">

    <!-- CSS -->
    {{ 'base.css' | asset_url | stylesheet_tag }}
    
    {% style %}
      :root {
        --font-heading: 'Cormorant Garamond', Georgia, serif;
        --font-body: 'Plus Jakarta Sans', sans-serif;
        
        --color-background: {{ settings.color_background | default: '#ffffff' }};
        --color-text: {{ settings.color_text | default: '#000000' }};
        --color-accent: {{ settings.color_accent | default: '#DDD3BE' }};
        --color-accent-light: {{ settings.color_accent_light | default: '#FAF9F6' }};
        --color-accent-dark: {{ settings.color_accent_dark | default: '#5C5446' }};
        
        --border-radius: {{ settings.border_radius | default: '6' }}px;
        --transition-duration: 300ms;
        --transition-timing: cubic-bezier(0.25, 0.46, 0.45, 0.94);
      }
    {% endstyle %}
  </head>

  <body class="template-{{ template.name }} luxury-smooth-scroll">
    <a class="skip-to-content-link button visually-hidden" href="#MainContent">
      Skip to content
    </a>

    <!-- Sticky Announcement Bar -->
    {% sections 'header-group' %}

    <main id="MainContent" class="content-for-layout focus-none" role="main" tabindex="-1">
      {{ content_for_layout }}
    </main>

    {% section 'footer' %}

    <!-- Slide-out Cart Drawer -->
    {%- if settings.cart_type == 'drawer' -%}
      {% render 'cart-drawer' %}
    {%- endif -%}

    <!-- Predictive Search Overlay -->
    {% render 'predictive-search-overlay' %}

    <script>
      window.shopUrl = '{{ request.origin }}';
      window.routes = {
        cart_add_url: '{{ routes.cart_add_url }}',
        cart_change_url: '{{ routes.cart_change_url }}',
        cart_update_url: '{{ routes.cart_update_url }}',
        predictive_search_url: '{{ routes.predictive_search_url }}'
      };
    </script>
  </body>
</html>`
  },
  base_css: {
    path: "assets/base.css",
    language: "css",
    content: `/* Modern CSS Reset */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-body);
  color: var(--color-text);
  background-color: var(--color-background);
  font-size: 16px;
  line-height: 1.6;
  font-weight: 300;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* Typography Hierarchy */
h1, h2, h3, h4, h5, h6,
.font-serif, .editorial-heading {
  font-family: var(--font-heading);
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-text);
}

a {
  color: inherit;
  text-decoration: none;
  transition: color var(--transition-duration) var(--transition-timing);
}

img {
  max-width: 100%;
  height: auto;
  vertical-align: middle;
  transition: transform var(--transition-duration) var(--transition-timing);
}

.container {
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 40px;
}

/* Premium Button System */
.btn, .button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px 36px;
  font-family: var(--font-body);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  border-radius: var(--border-radius);
  transition: all var(--transition-duration) var(--transition-timing);
  cursor: pointer;
  border: 1px solid transparent;
}

.btn-primary {
  background-color: #000000;
  color: #ffffff;
  border-color: #000000;
}

.btn-primary:hover {
  background-color: var(--color-accent);
  color: #000000;
  border-color: var(--color-accent);
}

.btn-secondary {
  background-color: transparent;
  color: #000000;
  border-color: #000000;
}

.btn-secondary:hover {
  background-color: #000000;
  color: #ffffff;
}`
  },
  icons_liquid: {
    path: "snippets/icons.liquid",
    language: "liquid",
    content: `{%- case icon -%}
  {%- when 'cart' -%}
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <path d="M16 10a4 4 0 0 1-8 0"></path>
    </svg>
  {%- when 'search' -%}
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="11" cy="11" r="8"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    </svg>
  {%- when 'hamburger' -%}
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
{%- endcase -%}`
  },
  header_liquid: {
    path: "sections/header.liquid",
    language: "liquid",
    content: `<header class="site-header{% if section.settings.sticky_header %} site-header--sticky{% endif %}{% if section.settings.transparent_header and template.name == 'index' %} site-header--transparent{% endif %}">
  <div class="container">
    <div class="header-wrapper">
      <div class="header-logo">
        <a href="{{ routes.root_url }}">
          <span class="logo-text">{{ section.settings.brand_text | default: 'BAB' }}</span>
        </a>
      </div>
      <nav class="desktop-navigation hidden md:flex">
        <ul class="nav-menu flex space-x-8">
          {%- for link in linklists[section.settings.menu].links -%}
            <li><a href="{{ link.url }}" class="nav-link">{{ link.title }}</a></li>
          {%- endfor -%}
        </ul>
      </nav>
    </div>
  </div>
</header>

{% schema %}
{
  "name": "Header",
  "settings": [
    { "type": "text", "id": "brand_text", "label": "Brand Logo", "default": "BAB" },
    { "type": "checkbox", "id": "sticky_header", "label": "Sticky Scroll", "default": true }
  ]
}
{% endschema %}`
  },
  announcement_liquid: {
    path: "sections/announcement-bar.liquid",
    language: "liquid",
    content: `{%- if section.settings.enable_announcement_bar -%}
  <div class="announcement-bar" style="background: {{ section.settings.bg_color }}; color: {{ section.settings.text_color }};">
    <span>{{ section.settings.text | default: 'Free Worldwide Delivery above ₹2000' }}</span>
  </div>
{%- endif -%}

{% schema %}
{
  "name": "Announcement Bar",
  "settings": [
    { "type": "checkbox", "id": "enable_announcement_bar", "label": "Show Bar", "default": true },
    { "type": "text", "id": "text", "label": "Announcement text", "default": "Worldwide Shipping" }
  ]
}
{% endschema %}`
  },
  hero_liquid: {
    path: "sections/hero.liquid",
    language: "liquid",
    content: `<section class="hero-section" style="background: {{ section.settings.bg_color }};">
  <div class="container">
    <div class="hero-grid">
      <div class="hero-content">
        <span class="hero-subtitle">{{ section.settings.subtitle }}</span>
        <h1 class="hero-title">{{ section.settings.heading }}</h1>
        <p class="hero-desc">{{ section.settings.description }}</p>
        <div class="hero-buttons">
          <a href="{{ section.settings.button_1_link }}" class="btn btn-primary">{{ section.settings.button_1_label }}</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="{{ section.settings.image | image_url: width: 1000 }}" alt="Lookbook model">
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "Hero Split Screen",
  "settings": [
    { "type": "text", "id": "subtitle", "label": "Kicker", "default": "AW26" },
    { "type": "text", "id": "heading", "label": "Title", "default": "BE YOUR OWN BRAND" },
    { "type": "image_picker", "id": "image", "label": "Hero Image" }
  ]
}
{% endschema %}`
  },
  brand_promise_liquid: {
    path: "sections/brand-promise.liquid",
    language: "liquid",
    content: `<section class="brand-promise-section">
  <div class="container">
    <div class="promise-grid">
      {%- for block in section.blocks -%}
        <div class="promise-card">
          <h3>{{ block.settings.title }}</h3>
          <p>{{ block.settings.description }}</p>
        </div>
      {%- endfor -%}
    </div>
  </div>
</section>`
  },
  featured_product_liquid: {
    path: "sections/featured-product.liquid",
    language: "liquid",
    content: `{%- assign product = all_products[section.settings.featured_product] -%}
<section class="featured-product-section">
  <div class="container">
    <div class="product-grid">
      <div class="product-gallery">
        <img src="{{ product.featured_image | image_url: width: 800 }}" alt="{{ product.title }}">
      </div>
      <div class="product-details">
        <h2>{{ product.title }}</h2>
        <span>{{ product.price | money }}</span>
        <button class="btn btn-primary">ADD TO CART</button>
      </div>
    </div>
  </div>
</section>`
  },
  cart_drawer_liquid: {
    path: "snippets/cart-drawer.liquid",
    language: "liquid",
    content: `<div class="cart-drawer-overlay">
  <div class="cart-drawer">
    <div class="cart-drawer-header">
      <h2>Shopping Bag ({{ cart.item_count }})</h2>
    </div>
    <div class="cart-drawer-items">
      {%- for item in cart.items -%}
        <div class="drawer-item">
          <h4>{{ item.product.title }}</h4>
          <span>{{ item.price | money }}</span>
        </div>
      {%- endfor -%}
    </div>
  </div>
</div>`
  },
  settings_schema: {
    path: "config/settings_schema.json",
    language: "json",
    content: `[
  {
    "name": "Colors",
    "settings": [
      { "type": "color", "id": "color_background", "label": "Background", "default": "#ffffff" },
      { "type": "color", "id": "color_text", "label": "Text", "default": "#000000" },
      { "type": "color", "id": "color_accent", "label": "Accent Warm Beige", "default": "#DDD3BE" }
    ]
  }
]`
  },
  settings_data: {
    path: "config/settings_data.json",
    language: "json",
    content: `{
  "current": {
    "sections": {
      "announcement-bar": {
        "type": "announcement-bar",
        "settings": {
          "enable_announcement_bar": true,
          "bg_color": "#000000",
          "text_color": "#ffffff"
        },
        "blocks": {
          "announcement_1": {
            "type": "announcement",
            "settings": {
              "text": "Premium Quality Tailoring | Worldwide complimentary delivery"
            }
          },
          "announcement_2": {
            "type": "announcement",
            "settings": {
              "text": "Free shipping on orders above ₹2000"
            }
          }
        },
        "block_order": [
          "announcement_1",
          "announcement_2"
        ]
      },
      "header": {
        "type": "header",
        "settings": {
          "logo_width": 120,
          "brand_text": "BAB",
          "sticky_header": true,
          "transparent_header": true,
          "enable_search": true,
          "enable_account": true
        }
      }
    },
    "presets": {
      "theme_info": {
        "color_background": "#ffffff",
        "color_text": "#000000",
        "color_accent": "#DDD3BE",
        "color_accent_light": "#FAF9F6",
        "color_accent_dark": "#5C5446",
        "border_radius": 6,
        "cart_type": "drawer",
        "social_instagram_link": "https://instagram.com/beabrand",
        "social_facebook_link": "https://facebook.com/beabrand",
        "social_pinterest_link": "https://pinterest.com/beabrand"
      }
    }
  }
}`
  },
  collections_liquid: {
    path: "sections/collections.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Collections Section
  Renders a luxury bento/grid layout of collection categories (e.g. Men, Women, Accessories)
{%- endcomment -%}

<section class="collections-section" id="Collections-{{ section.id }}" style="background-color: {{ section.settings.bg_color | default: '#ffffff' }};">
  <div class="container">
    
    {%- if section.settings.heading != blank -%}
      <div class="section-header text-center mb-16">
        <h2 class="section-title font-serif text-3xl md:text-4xl text-black uppercase tracking-wide">
          {{ section.settings.heading }}
        </h2>
        {%- if section.settings.subtitle != blank -%}
          <p class="section-subtitle font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">
            {{ section.settings.subtitle }}
          </p>
        {%- endif -%}
      </div>
    {%- endif -%}

    <div class="collections-grid">
      {%- for block in section.blocks -%}
        {%- assign collection = collections[block.settings.collection] -%}
        
        <div class="collection-card zoom-image-container relative rounded-md group" {{ block.shopify_attributes }}>
          <a href="{% if collection != blank %}{{ collection.url }}{% else %}/collections/all{% endif %}" class="collection-card-link block w-full h-full">
            
            <div class="collection-image-aspect-wrapper">
              {%- if block.settings.image != blank -%}
                <img src="{{ block.settings.image | image_url: width: 800 }}"
                     alt="{{ block.settings.image.alt | default: collection.title | default: 'Shop Collection' }}"
                     class="collection-card-image rounded-md"
                     width="600"
                     height="800"
                     loading="lazy" />
              {%- elsif collection.image != blank -%}
                <img src="{{ collection.image | image_url: width: 800 }}"
                     alt="{{ collection.title | escape }}"
                     class="collection-card-image rounded-md"
                     width="600"
                     height="800"
                     loading="lazy" />
              {%- else -%}
                <!-- Custom Unsplash Placeholders according to the block indices -->
                {%- assign fallback_img = 'https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1000&auto=format&fit=crop' -%}
                {%- if forloop.index == 2 -%}
                  {%- assign fallback_img = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop' -%}
                {%- elsif forloop.index == 3 -%}
                  {%- assign fallback_img = 'https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=1000&auto=format&fit=crop' -%}
                {%- endif -%}
                <div class="collection-placeholder rounded-md">
                  <img src="{{ fallback_img }}" alt="Collection portrait" class="collection-card-image rounded-md object-cover" />
                </div>
              {%- endif -%}
            </div>

            <!-- Gradient Card Overlay -->
            <div class="collection-card-overlay"></div>

            <!-- Text Content inside Card -->
            <div class="collection-card-content flex flex-col justify-end p-8 absolute inset-0 z-10 text-white">
              <h3 class="collection-card-name font-serif text-2xl md:text-3xl uppercase tracking-wider mb-2">
                {%- if collection != blank -%}{{ collection.title }}{%- else -%}{{ block.settings.title | default: 'COLLECTION' }}{%- endif -%}
              </h3>
              
              <div class="collection-shop-now-trigger flex items-center space-x-2 opacity-80 group-hover:opacity-100 transition-opacity">
                <span class="text-xs font-sans tracking-widest font-medium uppercase">Explore Pieces</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </div>
            </div>

          </a>
        </div>
      {%- endfor -%}
    </div>

  </div>
</section>

{% style %}
  .collections-section {
    padding: 100px 0;
  }
  .collections-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
  }
  .collection-card {
    background-color: var(--color-accent-light);
    overflow: hidden;
    position: relative;
    border-radius: var(--border-radius);
    aspect-ratio: 3/4;
  }
  .collection-image-aspect-wrapper {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .collection-image-aspect-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .collection-placeholder {
    width: 100%;
    height: 100%;
  }
  .collection-card-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.1) 60%, rgba(0,0,0,0) 100%);
    z-index: 2;
    transition: background-color var(--transition-duration) var(--transition-timing);
  }
  .collection-card:hover .collection-card-overlay {
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0) 100%);
  }
  .collection-card-content {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 3;
    padding: 30px;
  }
  .collection-card-name {
    margin-bottom: 8px;
    font-weight: 300;
  }
  .collection-shop-now-trigger svg {
    transition: transform var(--transition-duration) var(--transition-timing);
  }
  .collection-card:hover .collection-shop-now-trigger svg {
    transform: translateX(5px);
  }

  @media (max-width: 1024px) {
    .collections-grid {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    .collection-card {
      aspect-ratio: 4/5;
    }
  }
{% endstyle %}

{% schema %}
{
  "name": "Collection Grid",
  "max_blocks": 3,
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Section Heading",
      "default": "CURATED COLLECTIONS"
    },
    {
      "type": "text",
      "id": "subtitle",
      "label": "Small Subtitle",
      "default": "Precision-Crafted Categories"
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Section Background",
      "default": "#ffffff"
    }
  ],
  "blocks": [
    {
      "type": "collection_card",
      "name": "Collection Card",
      "settings": [
        {
          "type": "collection",
          "id": "collection",
          "label": "Shopify Collection"
        },
        {
          "type": "text",
          "id": "title",
          "label": "Custom Title Override",
          "default": "Collection Title"
        },
        {
          "type": "image_picker",
          "id": "image",
          "label": "Custom Image Card Override"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Featured Collections Trio",
      "blocks": [
        { "type": "collection_card", "settings": { "title": "MEN" } },
        { "type": "collection_card", "settings": { "title": "WOMEN" } },
        { "type": "collection_card", "settings": { "title": "ACCESSORIES" } }
      ]
    }
  ]
}
{% endschema %}`
  },
  lifestyle_gallery_liquid: {
    path: "sections/lifestyle-gallery.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Lifestyle Lookbook Gallery
  Generates a high-end alternating bento lookbook. Large images, spacious margins.
{%- endcomment -%}

<section class="lifestyle-gallery-section" id="Lookbook-{{ section.id }}" style="background-color: {{ section.settings.bg_color | default: '#FAF9F6' }};">
  <div class="container">
    
    {%- if section.settings.title != blank -%}
      <div class="section-header text-center mb-16">
        <h2 class="section-title font-serif text-3xl md:text-4xl text-black uppercase tracking-wide">
          {{ section.settings.title }}
        </h2>
        {%- if section.settings.subtitle != blank -%}
          <p class="section-subtitle font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">{{ section.settings.subtitle }}</p>
        {%- endif -%}
      </div>
    {%- endif -%}

    <div class="lookbook-gallery-grid">
      {%- for block in section.blocks -%}
        <div class="lookbook-item {% if block.settings.column_width == 'full' %}lookbook-item--full{% else %}lookbook-item--half{% endif %} zoom-image-container relative rounded-md group" {{ block.shopify_attributes }}>
          
          <div class="lookbook-image-wrapper">
            {%- if block.settings.image != blank -%}
              <img src="{{ block.settings.image | image_url: width: 1200 }}"
                   alt="{{ block.settings.image.alt | default: 'BAB luxury lookbook representation' }}"
                   class="lookbook-img rounded-md"
                   loading="lazy" />
            {%- else -%}
              <!-- Diverse editorial lookbook illustrations -->
              {%- assign lookbook_img = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop' -%}
              {%- if forloop.index == 2 -%}
                {%- assign lookbook_img = 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=1200&auto=format&fit=crop' -%}
              {%- elsif forloop.index == 3 -%}
                {%- assign lookbook_img = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop' -%}
              {%- endif -%}
              <div class="lookbook-placeholder rounded-md">
                <img src="{{ lookbook_img }}" alt="Lookbook image placeholder" class="lookbook-img rounded-md object-cover" />
              </div>
            {%- endif -%}
          </div>

          {%- if block.settings.caption != blank or block.settings.link_label != blank -%}
            <div class="lookbook-overlay flex flex-col justify-end p-8 absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {%- if block.settings.caption != blank -%}
                <h3 class="lookbook-caption font-serif text-xl md:text-2xl tracking-wide mb-2">{{ block.settings.caption }}</h3>
              {%- endif -%}
              {%- if block.settings.link_label != blank -%}
                <a href="{{ block.settings.link_url | default: '/collections/all' }}" class="lookbook-link font-sans text-xs uppercase tracking-widest font-medium flex items-center space-x-1.5 hover:underline">
                  <span>{{ block.settings.link_label }}</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              {%- endif -%}
            </div>
          {%- endif -%}

        </div>
      {%- endfor -%}
    </div>

  </div>
</section>

{% style %}
  .lifestyle-gallery-section {
    padding: 120px 0;
  }
  .lookbook-gallery-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
  .lookbook-item {
    overflow: hidden;
    position: relative;
    border-radius: var(--border-radius);
    background-color: var(--color-accent-light);
  }
  .lookbook-item--full {
    grid-column: span 2;
    aspect-ratio: 16/9;
  }
  .lookbook-item--half {
    aspect-ratio: 4/5;
  }
  .lookbook-image-wrapper {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .lookbook-image-wrapper img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .lookbook-placeholder {
    width: 100%;
    height: 100%;
  }
  .lookbook-overlay {
    background: linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0) 100%);
    transition: opacity 300ms ease;
  }
  .lookbook-item:hover .lookbook-overlay {
    opacity: 1;
  }

  @media (max-width: 768px) {
    .lookbook-gallery-grid {
      grid-template-columns: 1fr;
      gap: 30px;
    }
    .lookbook-item--full {
      grid-column: span 1;
      aspect-ratio: 4/5;
    }
  }
{% endstyle %}

{% schema %}
{
  "name": "Lifestyle Gallery",
  "settings": [
    {
      "type": "text",
      "id": "title",
      "label": "Section Title",
      "default": "THE EDITORIAL SERIES"
    },
    {
      "type": "text",
      "id": "subtitle",
      "label": "Small Subtitle",
      "default": "In-situ details from Lookbook III"
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Section Background",
      "default": "#FAF9F6"
    }
  ],
  "blocks": [
    {
      "type": "gallery_item",
      "name": "Lookbook Block",
      "settings": [
        {
          "type": "image_picker",
          "id": "image",
          "label": "Gallery Image"
        },
        {
          "type": "select",
          "id": "column_width",
          "label": "Column Width",
          "options": [
            { "value": "half", "label": "Half (Grid column)" },
            { "value": "full", "label": "Full Width (Spread row)" }
          ],
          "default": "half"
        },
        {
          "type": "text",
          "id": "caption",
          "label": "Hover Caption text"
        },
        {
          "type": "text",
          "id": "link_label",
          "label": "Hover Button Label"
        },
        {
          "type": "url",
          "id": "link_url",
          "label": "Hover Link URL"
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Lookbook Bento Grid",
      "blocks": [
        { "type": "gallery_item", "settings": { "column_width": "half", "caption": "THE SILK LINING", "link_label": "Discover detail" } },
        { "type": "gallery_item", "settings": { "column_width": "half", "caption": "GEOMETRIC COLLAR STRUCTURE", "link_label": "Discover detail" } },
        { "type": "gallery_item", "settings": { "column_width": "full", "caption": "AESTHETICS IN QUIET MOTION", "link_label": "View Lookbook" } }
      ]
    }
  ]
}
{% endschema %}`
  },
  footer_liquid: {
    path: "sections/footer.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Footer Section
  A highly organized editorial multi-column directory footer with logo, links, social icons, and credit lines.
{%- endcomment -%}

<footer class="site-footer" id="site-footer" style="background-color: {{ section.settings.bg_color | default: '#000000' }}; color: {{ section.settings.text_color | default: '#ffffff' }}; border-top: 1px solid rgba(255, 255, 255, 0.05);">
  <div class="container">
    <div class="footer-grid">
      
      <!-- Brand Logo Column -->
      <div class="footer-column footer-column--brand flex flex-col justify-between">
        <div class="brand-branding-wrapper">
          <span class="footer-logo-text font-serif text-2xl uppercase tracking-widest text-white mb-4 block">
            {{ section.settings.brand_text | default: 'BAB' }}
          </span>
          <p class="footer-brand-desc font-sans text-xs text-neutral-400 max-w-xs leading-relaxed font-light mb-6">
            {{ section.settings.brand_desc | default: 'Designing tailored, quiet-luxury contemporary garments that empower you to represent yourself. Be your own brand.' }}
          </p>
        </div>
        
        <!-- Social Icons rendering -->
        {%- if section.settings.show_socials -%}
          <div class="footer-socials flex space-x-4">
            {%- if settings.social_instagram_link != blank or true -%}
              <a href="{{ settings.social_instagram_link | default: '#' }}" class="social-icon-link hover:text-neutral-300" aria-label="Follow us on Instagram">
                {% render 'icons', icon: 'instagram' %}
              </a>
            {%- endif -%}
            {%- if settings.social_facebook_link != blank or true -%}
              <a href="{{ settings.social_facebook_link | default: '#' }}" class="social-icon-link hover:text-neutral-300" aria-label="Follow us on Facebook">
                {% render 'icons', icon: 'facebook' %}
              </a>
            {%- endif -%}
            {%- if settings.social_pinterest_link != blank or true -%}
              <a href="{{ settings.social_pinterest_link | default: '#' }}" class="social-icon-link hover:text-neutral-300" aria-label="Follow us on Pinterest">
                {% render 'icons', icon: 'pinterest' %}
              </a>
            {%- endif -%}
          </div>
        {%- endif -%}
      </div>

      <!-- Quick Links Column -->
      <div class="footer-column">
        <h3 class="footer-title font-sans font-medium text-[11px] uppercase tracking-widest text-white mb-6">
          {{ section.settings.menu_1_title | default: 'QUICK LINKS' }}
        </h3>
        <ul class="footer-menu">
          {%- for link in linklists[section.settings.menu_1].links -%}
            <li class="mb-3"><a href="{{ link.url }}" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">{{ link.title }}</a></li>
          {%- else -%}
            <!-- Fallbacks for theme demo -->
            <li class="mb-3"><a href="/collections/all" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Shop All Collections</a></li>
            <li class="mb-3"><a href="/collections/mens-outerwear" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Menswear tailoring</a></li>
            <li class="mb-3"><a href="/collections/womens-suits" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Womenswear fluid trench</a></li>
            <li class="mb-3"><a href="/blogs/journal" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Bespoke Editorial Journal</a></li>
          {%- endfor -%}
        </ul>
      </div>

      <!-- Customer Care Column -->
      <div class="footer-column">
        <h3 class="footer-title font-sans font-medium text-[11px] uppercase tracking-widest text-white mb-6">
          {{ section.settings.menu_2_title | default: 'CUSTOMER CARE' }}
        </h3>
        <ul class="footer-menu">
          {%- for link in linklists[section.settings.menu_2].links -%}
            <li class="mb-3"><a href="{{ link.url }}" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">{{ link.title }}</a></li>
          {%- else -%}
            <!-- Fallbacks -->
            <li class="mb-3"><a href="/pages/shipping" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Premium Global Shipping</a></li>
            <li class="mb-3"><a href="/pages/returns" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Hassle-Free Tailoring Returns</a></li>
            <li class="mb-3"><a href="/pages/faq" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Sizing Guide & FAQs</a></li>
            <li class="mb-3"><a href="/pages/contact" class="footer-menu-link text-xs text-neutral-400 hover:text-white font-light block">Boutique Appointments</a></li>
          {%- endfor -%}
        </ul>
      </div>

      <!-- Minimal Newsletter Column -->
      <div class="footer-column footer-column--newsletter">
        <h3 class="footer-title font-sans font-medium text-[11px] uppercase tracking-widest text-white mb-6">
          GET EXCLUSIVE UPDATES
        </h3>
        <p class="footer-newsletter-desc font-sans text-xs text-neutral-400 mb-4 leading-relaxed font-light">
          Sign up to get early alerts for bespoke capsule drops and styling lookbooks.
        </p>
        {%- form 'customer', class: 'footer-mini-newsletter-form' -%}
          <input type="hidden" name="contact[tags]" value="newsletter">
          <div class="footer-field-wrapper flex">
            <input type="email"
                   name="contact[email]"
                   class="footer-input border border-neutral-800 bg-neutral-900 text-white rounded-l text-xs p-3 w-full focus:outline-none focus:border-neutral-500"
                   placeholder="Your email"
                   required />
            <button type="submit" class="footer-submit-btn bg-white hover:bg-neutral-200 text-black px-4 rounded-r font-sans text-xs uppercase tracking-widest font-medium transition-all" aria-label="Subscribe">
              Join
            </button>
          </div>
        {%- endform -%}
      </div>

    </div>

    <!-- Bottom Copyright & Security Icons Bar -->
    <div class="footer-bottom flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-neutral-900 text-neutral-500 text-[10px] tracking-widest font-light font-sans uppercase">
      
      <div class="copyright-statement mb-4 md:mb-0">
        &copy; {{ 'now' | date: '%Y' }}, {{ shop.name | default: 'BAB - BE A BRAND' }} Luxury Ltd. All rights reserved.
      </div>

      <!-- Simulated or dynamic payment provider icons -->
      {%- if section.settings.show_payment_icons -%}
        <div class="payment-gateways flex space-x-3 opacity-40">
          <svg width="24" height="16" viewBox="0 0 24 16" fill="currentColor"><rect width="24" height="16" rx="2" fill="white"></rect><path d="M4 11l1-6h1.5l-1 6H4zm4-6h1.5l.8 3.5L11.5 5h1.5l-1 6h-1.5L9.5 7.5 8.7 11H7.2L8 5z" fill="#000000"></path></svg>
          <svg width="24" height="16" viewBox="0 0 24 16" fill="currentColor"><rect width="24" height="16" rx="2" fill="white"></rect><circle cx="9" cy="8" r="5" fill="#EB001B"></circle><circle cx="15" cy="8" r="5" fill="#F79E1B" fill-opacity="0.7"></circle></svg>
          <svg width="24" height="16" viewBox="0 0 24 16" fill="currentColor"><rect width="24" height="16" rx="2" fill="white"></rect><path d="M18 10V6M16 8h4" stroke="#000000" stroke-width="1.2"></path><circle cx="10" cy="8" r="3" stroke="#000000" stroke-width="1.2" fill="none"></circle></svg>
        </div>
      {%- endif -%}

    </div>
  </div>
</footer>

{% style %}
  .site-footer {
    padding: 80px 0 40px;
  }
  .footer-grid {
    display: grid;
    grid-template-columns: 1.2fr 0.8fr 0.8fr 1.2fr;
    gap: 40px;
  }
  .footer-logo-text {
    letter-spacing: 0.25em;
    font-weight: 500;
  }
  .footer-brand-desc {
    line-height: 1.8;
  }
  .footer-title {
    letter-spacing: 0.2em;
    font-weight: 600;
  }
  .footer-menu-link {
    transition: color 300ms ease;
  }
  .footer-field-wrapper {
    display: flex;
    overflow: hidden;
  }
  .footer-input {
    border: 1px solid #222;
    background-color: #111;
  }
  .footer-bottom {
    border-top: 1px solid #111;
  }
  .footer-socials {
    display: flex;
    gap: 16px;
  }
  .social-icon-link {
    color: #888;
    transition: color 300ms ease;
  }
  .social-icon-link:hover {
    color: #fff;
  }
  .mb-3 { margin-bottom: 12px; }

  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 40px;
    }
  }
  @media (max-width: 640px) {
    .footer-grid {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }
{% endstyle %}

{% schema %}
{
  "name": "Footer Directory",
  "settings": [
    {
      "type": "text",
      "id": "brand_text",
      "label": "Brand Monogram text",
      "default": "BAB"
    },
    {
      "type": "textarea",
      "id": "brand_desc",
      "label": "Brand Description text",
      "default": "Designing tailored, quiet-luxury contemporary garments that empower you to represent yourself. Be your own brand."
    },
    {
      "type": "link_list",
      "id": "menu_1",
      "label": "Quick Links Menu"
    },
    {
      "type": "text",
      "id": "menu_1_title",
      "label": "Quick Links Heading",
      "default": "QUICK NAVIGATE"
    },
    {
      "type": "link_list",
      "id": "menu_2",
      "label": "Customer Care Menu"
    },
    {
      "type": "text",
      "id": "menu_2_title",
      "label": "Customer Care Heading",
      "default": "CUSTOMER SERVICE"
    },
    {
      "type": "checkbox",
      "id": "show_socials",
      "label": "Show Social Media Channels",
      "default": true
    },
    {
      "type": "checkbox",
      "id": "show_payment_icons",
      "label": "Show Payment Methods Row",
      "default": true
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Background Color",
      "default": "#000000"
    },
    {
      "type": "color",
      "id": "text_color",
      "label": "Text Color",
      "default": "#ffffff"
    }
  ]
}
{% endschema %}`
  },
  testimonials_liquid: {
    path: "sections/testimonials.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Testimonials Section
  An editorial quote slider with star ratings and responsive, premium layouts.
{%- endcomment -%}

<section class="testimonials-section" id="Testimonials-{{ section.id }}" style="background-color: {{ section.settings.bg_color | default: '#ffffff' }}; border-top: 1px solid var(--color-accent-light); border-bottom: 1px solid var(--color-accent-light);">
  <div class="container">
    
    {%- if section.settings.heading != blank -%}
      <div class="section-header text-center mb-16">
        <h2 class="section-title font-serif text-3xl md:text-4xl text-black uppercase tracking-wide">
          {{ section.settings.heading }}
        </h2>
        {%- if section.settings.subtitle != blank -%}
          <p class="section-subtitle font-sans text-xs text-neutral-500 uppercase tracking-widest mt-2">{{ section.settings.subtitle }}</p>
        {%- endif -%}
      </div>
    {%- endif -%}

    <div class="testimonials-slider-container">
      <div class="testimonials-slider flex" id="testimonial-slides">
        {%- for block in section.blocks -%}
          <div class="testimonial-slide {% if forloop.first %}is-active{% endif %} flex flex-col items-center text-center px-4" {{ block.shopify_attributes }}>
            
            <!-- Stars -->
            <div class="testimonial-stars flex space-x-1 text-gold-400 mb-6" style="color: {{ section.settings.star_color | default: '#D4AF37' }};">
              {%- for i in (1..block.settings.rating) -%}
                {% render 'icons', icon: 'star' %}
              {%- endfor -%}
            </div>

            <!-- Review quote -->
            <blockquote class="testimonial-quote font-serif italic text-black leading-relaxed max-w-3xl mb-8">
              "{{ block.settings.quote }}"
            </blockquote>

            <!-- Author & Verified Status -->
            <div class="testimonial-author-wrapper flex items-center space-x-2">
              <span class="testimonial-author font-sans font-medium text-xs uppercase tracking-widest text-black">
                {{ block.settings.author }}
              </span>
              {%- if block.settings.verified -%}
                <span class="verified-badge font-sans text-neutral-400 text-[10px] uppercase tracking-wider flex items-center">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="mr-1 inline">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Verified Purchase
                </span>
              {%- endif -%}
            </div>

          </div>
        {%- endfor -%}
      </div>

      <!-- Testimonial Slider Navigations -->
      {%- if section.blocks.size > 1 -%}
        <div class="testimonial-nav flex justify-center space-x-4 mt-12">
          <button class="testimonial-nav-btn prev-btn" id="testimonial-prev-trigger" aria-label="Previous testimonial">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <div class="testimonial-dots-indicators flex items-center space-x-2">
            {%- for block in section.blocks -%}
              <span class="dot-indicator {% if forloop.first %}is-active{% endif %}" data-index="{{ forloop.index0 }}"></span>
            {%- endfor -%}
          </div>
          <button class="testimonial-nav-btn next-btn" id="testimonial-next-trigger" aria-label="Next testimonial">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      {%- endif -%}

    </div>

  </div>
</section>

{% style %}
  .testimonials-section {
    padding: 120px 0;
  }
  .testimonials-slider-container {
    position: relative;
    max-width: 900px;
    margin: 0 auto;
    overflow: hidden;
  }
  .testimonials-slider {
    width: 100%;
    position: relative;
    min-height: 200px;
  }
  .testimonial-slide {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    opacity: 0;
    visibility: hidden;
    transition: all 400ms ease;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .testimonial-slide.is-active {
    position: relative;
    opacity: 1;
    visibility: visible;
  }
  .testimonial-stars {
    display: flex;
    justify-content: center;
  }
  .testimonial-quote {
    font-size: clamp(1.4rem, 2.8vw, 2.2rem);
    font-weight: 300;
  }
  .testimonial-author {
    font-weight: 500;
  }
  .verified-badge {
    color: var(--color-accent-dark);
  }
  .testimonial-nav {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .testimonial-nav-btn {
    background: none;
    border: 1px solid var(--color-accent);
    color: #000;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 300ms ease;
  }
  .testimonial-nav-btn:hover {
    background-color: #000;
    color: #fff;
    border-color: #000;
  }
  .dot-indicator {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: var(--color-accent);
    display: inline-block;
    cursor: pointer;
    transition: background-color 300ms ease;
  }
  .dot-indicator.is-active {
    background-color: #000000;
  }
  .space-x-1 > * + * { margin-left: 4px; }
  .space-x-2 > * + * { margin-left: 8px; }
  .space-x-4 > * + * { margin-left: 16px; }
{% endstyle %}

{% javascript %}
  document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot-indicator');
    const prevBtn = document.getElementById('testimonial-prev-trigger');
    const nextBtn = document.getElementById('testimonial-next-trigger');
    
    if (slides.length <= 1) return;
    
    let currentIndex = 0;
    
    function showSlide(index) {
      slides[currentIndex].classList.remove('is-active');
      dots[currentIndex].classList.remove('is-active');
      
      currentIndex = index;
      if (currentIndex < 0) currentIndex = slides.length - 1;
      if (currentIndex >= slides.length) currentIndex = 0;
      
      slides[currentIndex].classList.add('is-active');
      dots[currentIndex].classList.add('is-active');
    }
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
      });
      nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
      });
    }
    
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'));
        showSlide(index);
      });
    });
  });
{% endjavascript %}

{% schema %}
{
  "name": "Testimonials",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Section Heading",
      "default": "THE EXPERIENCES"
    },
    {
      "type": "text",
      "id": "subtitle",
      "label": "Small Subtitle",
      "default": "Shared Authority in Our Craft"
    },
    {
      "type": "color",
      "id": "star_color",
      "label": "Star Color",
      "default": "#D4AF37"
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Section Background",
      "default": "#ffffff"
    }
  ],
  "blocks": [
    {
      "type": "review",
      "name": "Review Quote",
      "settings": [
        {
          "type": "range",
          "id": "rating",
          "min": 1,
          "max": 5,
          "step": 1,
          "default": 5,
          "label": "Star Rating"
        },
        {
          "type": "textarea",
          "id": "quote",
          "label": "Testimonial Quote",
          "default": "The quality of the Wool Trench Coat surpasses any designer label I have owned in the last ten years. Meticulous linings, clean borders, and heavy fabrics that make you feel truly expensive. Worth every single penny."
        },
        {
          "type": "text",
          "id": "author",
          "label": "Author Name",
          "default": "ALEXANDER V."
        },
        {
          "type": "checkbox",
          "id": "verified",
          "label": "Is Verified Buyer",
          "default": true
        }
      ]
    }
  ],
  "presets": [
    {
      "name": "Testimonials Quote Series",
      "blocks": [
        { "type": "review", "settings": { "author": "ALEXANDER V." } },
        { "type": "review", "settings": { "author": "DIANA M.", "quote": "Stunning drapes on the silk trenches! It is beautiful, quiet, heavy, and lets me feel like I am my own brand. Zero loud labeling is exactly what the luxury industry was missing." } }
      ]
    }
  ]
}
{% endschema %}`
  },
  our_story_liquid: {
    path: "sections/our-story.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Our Story Section
  An editorial-style side-by-side split layout telling the heritage story.
{%- endcomment -%}

<section class="our-story-section" id="OurStory-{{ section.id }}" style="background-color: {{ section.settings.bg_color | default: '#FAF9F6' }};">
  <div class="container">
    <div class="story-grid {% if section.settings.image_alignment == 'right' %}story-grid--reverse{% endif %}">
      
      <!-- Story Image Block -->
      <div class="story-image-block zoom-image-container relative">
        {%- if section.settings.image != blank -%}
          <div class="story-image-aspect-wrapper">
            <img src="{{ section.settings.image | image_url: width: 1000 }}"
                 alt="{{ section.settings.image.alt | default: 'Our Story Editorial' }}"
                 class="story-main-image rounded-md shadow-sm"
                 width="800"
                 height="1000"
                 loading="lazy" />
          </div>
        {%- else -%}
          <!-- Fallback high-fashion editorial imagery -->
          <div class="story-image-placeholder rounded-md">
            <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop"
                 alt="Heritage craftsmanship"
                 class="story-main-image rounded-md object-cover" />
          </div>
        {%- endif -%}
      </div>

      <!-- Story Text Block -->
      <div class="story-text-block flex flex-col justify-center">
        
        {%- if section.settings.kicker != blank -%}
          <span class="story-kicker font-sans text-xs text-neutral-500 uppercase tracking-widest mb-4">
            {{ section.settings.kicker }}
          </span>
        {%- endif -%}

        <h2 class="story-title font-serif text-3xl md:text-5xl text-black leading-tight mb-6 uppercase tracking-wide">
          {{ section.settings.heading | default: 'THE ARCHITECTURE OF QUIET LUXURY' }}
        </h2>

        <div class="story-paragraph font-sans text-neutral-600 leading-relaxed mb-8 font-light text-sm md:text-base">
          {{ section.settings.content | default: 'BAB is founded upon the principle of self-actualization. We believe you should not wear a brand to define your identity — you should be your own brand. Our garments feature zero loud logos, letting our master-crafted Italian fabrics, precise geometric lines, and bespoke fits assert your authority. We design for the quiet creators of the modern world.' }}
        </div>

        {%- if section.settings.button_label != blank -%}
          <div class="story-actions">
            <a href="{{ section.settings.button_link | default: '/pages/about-us' }}" class="btn btn-secondary button button-secondary">
              {{ section.settings.button_label }}
            </a>
          </div>
        {%- endif -%}

      </div>

    </div>
  </div>
</section>

{% style %}
  .our-story-section {
    padding: 120px 0;
  }
  .story-grid {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 100px;
    align-items: center;
  }
  .story-grid--reverse {
    grid-template-columns: 1.1fr 0.9fr;
  }
  .story-grid--reverse .story-image-block {
    order: 2;
  }
  .story-grid--reverse .story-text-block {
    order: 1;
  }
  .story-image-block {
    width: 100%;
    border-radius: var(--border-radius);
    overflow: hidden;
  }
  .story-image-aspect-wrapper {
    position: relative;
    padding-top: 130%; /* Editorial Portrait aspect */
    width: 100%;
  }
  .story-image-aspect-wrapper img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .story-image-placeholder {
    width: 100%;
    aspect-ratio: 3/4;
    background-color: #eee;
    overflow: hidden;
  }
  .story-image-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .story-kicker {
    font-size: 11px;
    letter-spacing: 0.2em;
    font-weight: 600;
    color: var(--color-accent-dark);
  }
  .story-title {
    font-size: clamp(2.4rem, 4.5vw, 4.8rem);
    font-weight: 300;
    letter-spacing: -0.01em;
  }
  .story-paragraph {
    max-width: 520px;
    font-size: 15px;
    line-height: 1.8;
  }

  @media (max-width: 1024px) {
    .story-grid, .story-grid--reverse {
      grid-template-columns: 1fr;
      gap: 50px;
    }
    .story-image-block, .story-text-block {
      order: unset !important;
    }
    .story-text-block {
      text-align: center;
      align-items: center;
    }
    .story-paragraph {
      margin-left: auto;
      margin-right: auto;
    }
  }
{% endstyle %}

{% schema %}
{
  "name": "Our Story",
  "settings": [
    {
      "type": "text",
      "id": "kicker",
      "label": "Small Subtitle",
      "default": "ESTABLISHED IN THE DETAILS"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Section Title",
      "default": "THE ARCHITECTURE OF QUIET LUXURY"
    },
    {
      "type": "textarea",
      "id": "content",
      "label": "Story Paragraph",
      "default": "BAB is founded upon the principle of self-actualization. We believe you should not wear a brand to define your identity — you should be your own brand. Our garments feature zero loud logos, letting our master-crafted Italian fabrics, precise geometric lines, and bespoke fits assert your authority. We design for the quiet creators of the modern world."
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Button Label",
      "default": "READ OUR MANIFESTO"
    },
    {
      "type": "url",
      "id": "button_link",
      "label": "Button Link"
    },
    {
      "type": "image_picker",
      "id": "image",
      "label": "Editorial Story Image"
    },
    {
      "type": "select",
      "id": "image_alignment",
      "label": "Image Alignment (Desktop)",
      "options": [
        { "value": "left", "label": "Left" },
        { "value": "right", "label": "Right" }
      ],
      "default": "left"
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Background Color",
      "default": "#FAF9F6"
    }
  ],
  "presets": [
    {
      "name": "Editorial Story Block",
      "category": "Text with Image"
    }
  ]
}
{% endschema %}`
  },
  newsletter_liquid: {
    path: "sections/newsletter.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Newsletter Section
  Elegant modern minimalist style for newsletter subscription with a quiet luxury card.
{%- endcomment -%}

<section class="newsletter-section" id="Newsletter-{{ section.id }}" style="background-color: {{ section.settings.bg_color | default: '#FAF9F6' }};">
  <div class="container">
    <div class="newsletter-card rounded-md shadow-sm border border-neutral-100 flex flex-col items-center text-center">
      
      <span class="newsletter-subtitle font-sans text-xs text-neutral-500 uppercase tracking-widest mb-4">
        {{ section.settings.subtitle | default: 'MEMBER PRIVILEGES' }}
      </span>

      <h2 class="newsletter-title font-serif text-3xl md:text-5xl text-black uppercase tracking-wide mb-4">
        {{ section.settings.heading | default: 'JOIN THE JOURNAL' }}
      </h2>

      <p class="newsletter-description font-sans text-neutral-600 leading-relaxed font-light mb-8 max-w-xl text-xs md:text-sm">
        {{ section.settings.description | default: 'Receive early private access to bespoke capsule collections, invitation-only boutique launches, and journal articles on contemporary art and quiet tailoring.' }}
      </p>

      <!-- Shopify standard newsletter subscription form -->
      {%- form 'customer', class: 'newsletter-form w-full max-w-lg' -%}
        <input type="hidden" name="contact[tags]" value="newsletter">
        <div class="newsletter-form-inner flex flex-col md:flex-row gap-4 w-full">
          
          <div class="field-wrapper flex-grow relative">
            <input id="NewsletterForm--{{ section.id }}"
                   type="email"
                   name="contact[email]"
                   class="form-input rounded"
                   value="{{ form.email }}"
                   aria-required="true"
                   autocorrect="off"
                   autocapitalize="off"
                   autocomplete="email"
                   {% if form.errors %}
                     autofocus
                     aria-invalid="true"
                     aria-describedby="Newsletter-error--{{ section.id }}"
                   {% elsif form.posted_successfully? %}
                     aria-describedby="Newsletter-success--{{ section.id }}"
                   {% endif %}
                   placeholder="Your email address"
                   required />
          </div>

          <button type="submit" class="btn btn-primary button button-primary" name="commit" id="Subscribe--{{ section.id }}" aria-label="Subscribe to newsletter">
            {{ section.settings.button_label | default: 'SUBSCRIBE' }}
          </button>

        </div>

        {%- if form.errors -%}
          <small class="newsletter-form-message newsletter-form-error text-red-500 font-sans text-xs mt-3 block" id="Newsletter-error--{{ section.id }}">
            {{ form.errors.translated_fields.email | capitalize }} {{ form.errors.messages.email }}
          </small>
        {%- endif -%}

        {%- if form.posted_successfully? -%}
          <p class="newsletter-form-message newsletter-form-success text-emerald-600 font-sans text-xs mt-3 block" id="Newsletter-success--{{ section.id }}">
            Thank you. You have been added to our private journal list.
          </p>
        {%- endif -%}

      {%- endform -%}

    </div>
  </div>
</section>

{% style %}
  .newsletter-section {
    padding: 120px 0;
  }
  .newsletter-card {
    background-color: #ffffff;
    padding: 80px 40px;
    max-width: 1000px;
    margin: 0 auto;
    border-radius: var(--border-radius);
    border: 1px solid var(--color-accent-light);
  }
  .newsletter-subtitle {
    font-size: 11px;
    letter-spacing: 0.25em;
    font-weight: 600;
    color: var(--color-accent-dark);
  }
  .newsletter-title {
    font-size: clamp(2.4rem, 4.5vw, 4.2rem);
    font-weight: 300;
  }
  .newsletter-description {
    font-size: 14px;
    line-height: 1.8;
  }
  .newsletter-form-inner {
    display: flex;
    gap: 12px;
  }
  .field-wrapper {
    flex-grow: 1;
  }

  @media (max-width: 768px) {
    .newsletter-card {
      padding: 50px 20px;
    }
    .newsletter-form-inner {
      flex-direction: column;
    }
  }
{% endstyle %}

{% schema %}
{
  "name": "Newsletter Subscribe",
  "settings": [
    {
      "type": "text",
      "id": "subtitle",
      "label": "Small Subtitle",
      "default": "MEMBER PRIVILEGES"
    },
    {
      "type": "text",
      "id": "heading",
      "label": "Section Title",
      "default": "JOIN THE JOURNAL"
    },
    {
      "type": "textarea",
      "id": "description",
      "label": "Section Subtext",
      "default": "Receive early private access to bespoke capsule collections, invitation-only boutique launches, and journal articles on contemporary art and quiet tailoring."
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Button Label",
      "default": "SUBSCRIBE"
    },
    {
      "type": "color",
      "id": "bg_color",
      "label": "Section Background",
      "default": "#FAF9F6"
    }
  ],
  "presets": [
    {
      "name": "Minimalist Newsletter",
      "category": "Promotional"
    }
  ]
}
{% endschema %}`
  },
  predictive_search_overlay_liquid: {
    path: "snippets/predictive-search-overlay.liquid",
    language: "liquid",
    content: `{%- comment -%}
  BAB - BE A BRAND | Shopify Predictive Search Overlay Snippet
  Displays a beautiful full-screen modal overlay for typing search queries.
{%- endcomment -%}

<div class="search-overlay-modal" id="SearchOverlayModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="SearchModalTitle">
  <div class="search-overlay-container flex flex-col justify-start">
    
    <!-- Top Action Bar -->
    <div class="search-overlay-header flex items-center justify-between p-6">
      <span class="search-modal-title logo-text text-neutral-400 font-serif text-sm uppercase tracking-widest" id="SearchModalTitle">BAB - PREDICTIVE DISCOVERY</span>
      <button class="search-close-btn p-3 text-black hover:scale-105 transition-transform" id="SearchCloseTrigger" aria-label="Close search overlay">
        {% render 'icons', icon: 'close' %}
      </button>
    </div>

    <!-- Search Input Area -->
    <div class="search-input-section py-12 border-b border-neutral-100">
      <div class="container max-w-4xl mx-auto">
        <form action="{{ routes.search_url }}" method="get" role="search" class="search-form relative">
          <div class="search-input-wrapper flex items-center border-b border-black pb-4">
            <span class="search-input-icon mr-4 text-neutral-400">
              {% render 'icons', icon: 'search' %}
            </span>
            <input type="search"
                   name="q"
                   id="SearchInputMain"
                   value="{{ search.terms | escape }}"
                   placeholder="SEARCH SILK TRENCH, WOOL SUITING, ACCESSORIES..."
                   class="search-input-element font-serif text-xl md:text-3xl font-light w-full bg-transparent border-none text-black focus:outline-none placeholder-neutral-300 uppercase tracking-wide"
                   role="combobox"
                   aria-expanded="false"
                   aria-owns="predictive-search-results"
                   aria-controls="predictive-search-results"
                   aria-haspopup="listbox"
                   aria-autocomplete="list"
                   autocorrect="off"
                   autocomplete="off"
                   autocapitalize="off"
                   spellcheck="false" />
          </div>
        </form>
      </div>
    </div>

    <!-- Suggestions & Predictive Results Body -->
    <div class="search-results-section flex-1 overflow-y-auto py-12 bg-neutral-50/50">
      <div class="container max-w-4xl mx-auto">
        <div class="search-suggestions-grid grid grid-cols-1 md:grid-cols-2 gap-12" id="PredictiveSearchResults">
          
          <!-- Quick Suggestions Column -->
          <div class="quick-links-column">
            <h3 class="suggestions-header font-sans font-medium text-[10px] uppercase tracking-widest text-neutral-400 mb-6">
              SUGGESTED DISCOVERIES
            </h3>
            <ul class="suggestions-links-list font-serif text-lg text-black space-y-4">
              <li><a href="/search?q=trench" class="suggestion-link hover:underline block">L'ART DE VIVRE SILK TRENCH</a></li>
              <li><a href="/search?q=suit" class="suggestion-link hover:underline block">DOUBLE BREASTED WOOL SUIT</a></li>
              <li><a href="/search?q=silk" class="suggestion-link hover:underline block">ITALIAN SATIN SILK SHIRTS</a></li>
              <li><a href="/search?q=minimal" class="suggestion-link hover:underline block">MONOCHROME BASICS</a></li>
            </ul>
          </div>

          <!-- Featured Collections Preview Column -->
          <div class="featured-collections-column">
            <h3 class="suggestions-header font-sans font-medium text-[10px] uppercase tracking-widest text-neutral-400 mb-6">
              POPULAR CATEGORIES
            </h3>
            <div class="collections-quick-grid grid grid-cols-3 gap-3">
              <a href="/collections/menswear" class="col-quick-item text-center">
                <div class="col-quick-img aspect-[3/4] rounded bg-neutral-100 overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=150" alt="Menswear" class="object-cover w-full h-full">
                </div>
                <span class="col-quick-label font-sans text-[9px] uppercase tracking-widest font-medium text-black">Mens</span>
              </a>
              <a href="/collections/womenswear" class="col-quick-item text-center">
                <div class="col-quick-img aspect-[3/4] rounded bg-neutral-100 overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150" alt="Womenswear" class="object-cover w-full h-full">
                </div>
                <span class="col-quick-label font-sans text-[9px] uppercase tracking-widest font-medium text-black">Womens</span>
              </a>
              <a href="/collections/accessories" class="col-quick-item text-center">
                <div class="col-quick-img aspect-[3/4] rounded bg-neutral-100 overflow-hidden mb-2">
                  <img src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=150" alt="Accessories" class="object-cover w-full h-full">
                </div>
                <span class="col-quick-label font-sans text-[9px] uppercase tracking-widest font-medium text-black">Accessories</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
</div>

{% style %}
  .search-overlay-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #ffffff;
    z-index: 1100;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-20px);
    transition: all 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }
  .search-overlay-modal.is-open {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
  .search-overlay-container {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  .search-close-btn {
    background: none;
    border: none;
    cursor: pointer;
  }
  .search-input-element {
    border: none;
    background: none;
  }
  .search-input-element:focus {
    outline: none;
  }
  .suggestions-links-list li {
    list-style: none;
  }
  .suggestions-links-list a {
    transition: color 200ms ease;
  }
  .suggestions-links-list a:hover {
    color: var(--color-accent-dark);
  }
  .space-y-4 > * + * { margin-top: 16px; }
{% endstyle %}`
  }
};
