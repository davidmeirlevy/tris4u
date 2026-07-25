<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <div class="site-root">
    <header class="site-header">
      <div class="site-header__brand">
        <h1>
          <NuxtLink to="/">{{ site.shortName }}</NuxtLink>
        </h1>
        <p class="site-header__tagline">{{ site.tagline }}</p>
      </div>
      <div class="site-header__cta">
        <CallButton size="large" />
        <CallButton variant="whatsapp" />
      </div>
      <SiteNav />
    </header>

    <main id="main-content">
      <slot />
    </main>

    <SiteFooter />
    <StickyCallBar />
  </div>
</template>
