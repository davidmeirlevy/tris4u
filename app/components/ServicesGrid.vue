<script setup lang="ts">
import { offeredServices } from '~/utils/services'

defineProps<{
  heading?: string
  showLinks?: boolean
}>()
</script>

<template>
  <section class="content-section">
    <h2 v-if="heading">{{ heading }}</h2>
    <ul class="services-grid">
      <li v-for="service in offeredServices" :key="service.title" class="services-grid__item">
        <component
          :is="showLinks && service.link ? 'NuxtLink' : 'div'"
          :to="showLinks && service.link ? service.link : undefined"
          class="service-card"
          :class="{ 'service-card--link': showLinks && service.link }"
        >
          <h3 class="service-card__title">{{ service.title }}</h3>
          <p class="service-card__desc">{{ service.description }}</p>
          <span v-if="showLinks && service.link" class="service-card__more">לפרטים ←</span>
        </component>
      </li>
    </ul>
  </section>
</template>
