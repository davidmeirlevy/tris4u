<script setup lang="ts">
import { site } from '~/utils/site'

defineProps<{
  variant?: 'primary' | 'secondary' | 'whatsapp'
  size?: 'normal' | 'large'
}>()
</script>

<template>
  <a
    v-if="variant === 'whatsapp'"
    :href="site.whatsapp"
    class="btn btn-whatsapp"
    :class="{ 'btn-large': size === 'large' }"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="שליחת הודעה בוואטסאפ"
  >
    וואטסאפ
  </a>
  <a
    v-else
    :href="`tel:${site.phoneTel}`"
    class="btn"
    :class="[
      variant === 'secondary' ? 'btn-secondary' : 'btn-primary',
      { 'btn-large': size === 'large' },
    ]"
    aria-label="התקשרו עכשיו"
  >
    {{ site.phoneDisplay }}
  </a>
</template>
