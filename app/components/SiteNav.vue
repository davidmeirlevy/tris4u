<script setup lang="ts">
const links = [
  { to: '/prices', label: 'מחירי התיקונים' },
  { to: '/mitkapel', label: 'איך לטפל בתריס מתקפל' },
  { to: '/hazaza', label: 'איך לטפל בתריסי הזזה' },
  { to: '/contact', label: 'צרו איתי קשר!' },
] as const
</script>

<template>
  <div class="menu-wrapper">
    <nav class="menu" aria-label="ניווט ראשי">
      <span v-for="link in links" :key="link.to" class="menu-link">
        <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
      </span>
    </nav>
  </div>
</template>
