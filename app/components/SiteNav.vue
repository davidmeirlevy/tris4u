<script setup lang="ts">
const links = [
  { to: '/', label: 'דף הבית' },
  { to: '/prices', label: 'מחירי התיקונים' },
  { to: '/mitkapel', label: 'תריס מתקפל' },
  { to: '/hazaza', label: 'תריסי הזזה' },
  { to: '/contact', label: 'צרו קשר' },
] as const
</script>

<template>
  <nav class="site-nav" aria-label="ניווט ראשי">
    <NuxtLink
      v-for="link in links"
      :key="link.to"
      :to="link.to"
      class="site-nav__link"
      active-class="site-nav__link--active"
      exact-active-class="site-nav__link--active"
    >
      {{ link.label }}
    </NuxtLink>
  </nav>
</template>
