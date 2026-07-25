<script setup lang="ts">
import { excludedServices } from '~/utils/services'
</script>

<template>
  <aside class="exclusions-callout" aria-label="שירותים שלא מבוצעים">
    <h2 class="exclusions-callout__title">חשוב לדעת — לא מתמחה ב:</h2>
    <ul class="exclusions-callout__list">
      <li v-for="item in excludedServices" :key="item">{{ item }}</li>
    </ul>
    <p class="exclusions-callout__note">
      כך תדעו בדיוק במה אני מתמחה — וגם גוגל יבין לאילו חיפושים העסק מתאים.
    </p>
  </aside>
</template>
