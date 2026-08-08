<script setup lang="ts">
import { pages, site } from '~/utils/site'

usePageSeo(pages['/']!)

const heroImage = '/images/hero-manual-shutter-repair.png'

useSeoMeta({
  ogImage: `${site.url}${heroImage}`,
  twitterImage: `${site.url}${heroImage}`,
})
</script>

<template>
  <div>
    <section class="hero hero--split">
      <div class="hero__content">
        <h1 class="hero__title">תיקון תריסי גלילה ידניים וחלונות הזזה</h1>
        <p class="hero__lead">
          אני, משה מאיר, מתמחה בתיקון תריסים ידניים, מנגנונים, רצועות וחלונות הזזה
          מאלומיניום — בגוש דן.
        </p>
        <p class="hero__price">
          <span class="hero__price-amount">{{ site.priceLabelWithTotal }}</span>
          לתריס גלילה ידני — מחיר סופי, כולל הכל
        </p>
        <div class="hero__actions">
          <CallButton size="large" />
          <CallButton variant="whatsapp" size="large" />
          <NuxtLink to="/shirutim" class="btn btn-secondary btn-large">כל השירותים</NuxtLink>
        </div>
      </div>
      <div class="hero__media">
        <img
          :src="heroImage"
          alt="טכנאי מתקן תריס גלילה ידני — החלפת רצועות ומנגנון, משה מאיר בגוש דן"
          width="1024"
          height="1024"
          fetchpriority="high"
          decoding="async"
        />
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
          או כולם ביחד — המחיר הוא {{ site.priceLabelWithTotal }}, כולל הכל.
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
