<script setup lang="ts">
import { pages } from '~/utils/site'

usePageSeo(pages['/']!)
</script>

<template>
  <div>
    <section class="hero">
      <h1 class="hero__title">תיקון תריסי גלילה ידניים וחלונות הזזה</h1>
      <p class="hero__lead">
        אני, משה מאיר, מתמחה בתיקון תריסים ידניים, מנגנונים, רצועות וחלונות הזזה
        מאלומיניום — בגוש דן.
      </p>
      <p class="hero__price">
        <span class="hero__price-amount">280 ₪</span>
        לתריס גלילה ידני — מחיר סופי, כולל הכל
      </p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
        <NuxtLink to="/shirutim" class="btn btn-secondary btn-large">כל השירותים</NuxtLink>
      </div>
    </section>

    <TrustStrip />

    <article class="category-content">
      <ServicesGrid heading="במה אני מתמחה" show-links />

      <ExclusionsCallout />

      <section class="content-section">
        <h2>מה כולל התיקון לתריס מתקפל?</h2>
        <p>
          לא משנה מה התקלקל — חבל קרוע, רצועות קרועות, שלבים שבורים, קפיץ שבור,
          או כולם ביחד — המחיר הוא 280 ₪, כולל הכל.
        </p>
        <p>
          המחיר הוא סופי, אין תוספות באמצע העבודה.<br />
          <strong>לא תיקנתי — לא שילמת!</strong>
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
        <h2>צריכים תיקון עכשיו?</h2>
        <p>התקשרו או שלחו הודעה — נתאם ביקור מהיר.</p>
        <div class="hero__actions">
          <CallButton size="large" />
          <CallButton variant="whatsapp" size="large" />
        </div>
      </section>
    </article>
  </div>
</template>
