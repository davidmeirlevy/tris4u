<script setup lang="ts">
import { site } from '~/utils/site'

const links = [
  { to: '/shirutim', label: 'שירותים' },
  { to: '/prices', label: 'מחירים' },
  { to: '/mitkapel', label: 'תריס מתקפל' },
  { to: '/halonot-hazaza', label: 'חלונות הזזה' },
  { to: '/hazaza', label: 'תריסי הזזה' },
  { to: '/contact', label: 'צור קשר' },
] as const
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <p class="site-footer__tagline">
        <strong>מתחייב להיות הוגן, אמין, זול וזריז</strong><br />
        <strong>לא תיקנתי — לא שילמת!</strong>
      </p>

      <nav class="site-footer__nav" aria-label="קישורים בתחתית האתר">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }}
        </NuxtLink>
      </nav>

      <p class="site-footer__contact">
        <a :href="`tel:${site.phoneTel}`">{{ site.phoneDisplay }}</a>
        ·
        <a :href="site.whatsapp" target="_blank" rel="noopener noreferrer">וואטסאפ</a>
        ·
        {{ site.area }}
      </p>
    </div>
  </footer>
</template>
