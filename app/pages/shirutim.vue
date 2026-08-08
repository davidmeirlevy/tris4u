<script setup lang="ts">
import { pages, site } from '~/utils/site'

usePageSeo(pages['/shirutim']!)
</script>

<template>
  <article class="category-content">
    <header class="page-header">
      <h1>שירותי תיקון — במה אני מתמחה</h1>
      <p class="page-header__lead">
        תריסי גלילה ידניים, מנגנונים, רצועות וחלונות הזזה מאלומיניום — בגוש דן
      </p>
    </header>

    <ServicesGrid heading="השירותים שאני מציע" show-links />

    <ExclusionsCallout />

    <section class="content-section">
      <h2>מחיר לתריס מתקפל</h2>
      <p>
        לתיקון תריס גלילה ידני (מתקפל) — מחיר קבוע של {{ site.priceLabelWithTotal }} לתריס, כולל הכל: חבל,
        רצועות, שלבים, קפיץ. מחיר סופי, בלי תוספות.
      </p>
      <p>
        <NuxtLink to="/prices">פרטי מחירים ←</NuxtLink>
        ·
        <NuxtLink to="/mitkapel">מדריך לתריס מתקפל ←</NuxtLink>
        ·
        <NuxtLink to="/halonot-hazaza">חלונות הזזה ←</NuxtLink>
      </p>
    </section>

    <section class="cta-panel">
      <h2>צריכים תיקון?</h2>
      <p>התקשרו או שלחו הודעה — נתאם ביקור מהיר.</p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
      </div>
    </section>
  </article>
</template>
