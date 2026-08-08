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
      <h2>תריס גלילה ידני (מתקפל)</h2>
      <p class="price-card__amount">{{ site.priceLabelWithTotal }}</p>
      <p class="price-card__note">לתריס — כולל הכל</p>
      <ul class="service-list">
        <li>תיקון תריסי גלילה ידניים — חלון או דלת למרפסת</li>
        <li>החלפת רצועות, חבלים, שלבים וקפיץ — הכל באותו מחיר</li>
        <li>מחיר סופי — <strong>אין תוספות באמצע העבודה</strong></li>
      </ul>
    </section>

    <section class="content-section">
      <h2>שירותים נוספים</h2>
      <p>
        תיקון מנגנוני תריס, חלונות הזזה מאלומיניום, מנעולים וכיוון חלונות שנתקעים —
        <NuxtLink to="/shirutim">ראו את כל השירותים ←</NuxtLink>
      </p>
    </section>

    <ExclusionsCallout />

    <p class="content-highlight">
      <strong>לא תיקנתי — לא שילמת!</strong>
    </p>

    <section class="cta-panel">
      <p>לתיאום ביקור והצעת מחיר לתריסי הזזה וחלונות הזזה — התקשרו:</p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
      </div>
    </section>
  </article>
</template>
