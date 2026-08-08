<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <ul class="trust-strip" aria-label="יתרונות השירות">
    <li class="trust-strip__item">
      <strong>{{ site.priceLabelWithTotal }}</strong>
      <span>מחיר קבוע לתריס מתקפל</span>
    </li>
    <li class="trust-strip__item">
      <strong>ללא הפתעות</strong>
      <span>אין תוספות באמצע העבודה</span>
    </li>
    <li class="trust-strip__item">
      <strong>לא תיקנתי — לא שילמת</strong>
      <span>מתחייב להיות הוגן ואמין</span>
    </li>
    <li class="trust-strip__item">
      <strong>גוש דן</strong>
      <span>שירות מהיר באזור המרכז</span>
    </li>
  </ul>
</template>
