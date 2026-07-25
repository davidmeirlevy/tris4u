<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <div class="site-root">
    <header class="site-header">
      <div class="site-header__inner">
        <div class="site-header__brand">
          <NuxtLink to="/" class="site-header__logo">
            <span class="site-header__name">{{ site.shortName }}</span>
            <span class="site-header__tagline">{{ site.tagline }}</span>
          </NuxtLink>
        </div>

        <SiteNav />

        <div class="site-header__cta">
          <CallButton />
          <CallButton variant="whatsapp" />
        </div>
      </div>
    </header>

    <LayoutScene />

    <main id="main-content">
      <slot />
    </main>

    <SiteFooter />
    <StickyCallBar />
  </div>
</template>
