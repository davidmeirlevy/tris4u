<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <div class="sticky-call-bar" aria-label="התקשרו או שלחו הודעה">
    <a :href="`tel:${site.phoneTel}`" class="sticky-call-bar__phone">
      התקשרו: {{ site.phoneDisplay }}
    </a>
    <a
      :href="site.whatsapp"
      class="sticky-call-bar__whatsapp"
      target="_blank"
      rel="noopener noreferrer"
    >
      וואטסאפ
    </a>
  </div>
</template>
