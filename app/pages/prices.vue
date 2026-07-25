<script setup lang="ts">
import { pages, site } from '~/utils/site'

usePageSeo(pages['/prices']!)
</script>

<template>
  <article class="category-content">
    <header class="page-header">
      <h1>מחירי תיקון תריסים</h1>
      <p class="page-header__lead">מחירים שקופים — בלי הפתעות ובלי תוספות</p>
    </header>

    <section class="price-card">
      <h2>תריס מתקפל</h2>
      <p class="price-card__amount">{{ site.priceLabel }}</p>
      <p class="price-card__note">לתריס — כולל הכל</p>
      <ul class="service-list">
        <li>חלון או דלת יציאה למרפסת</li>
        <li>שלבים שבורים, חבלים שנקרעו, קפיץ מקולקל — הכל באותו מחיר</li>
        <li>מחיר סופי — <strong>אין תוספות באמצע העבודה</strong></li>
      </ul>
    </section>

    <p class="content-highlight">
      <strong>לא תיקנתי — לא שילמת!</strong>
    </p>

    <section class="cta-panel">
      <p>לתיאום ביקור והצעת מחיר לתריסי הזזה — התקשרו:</p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
      </div>
    </section>
  </article>
</template>
