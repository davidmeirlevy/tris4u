<script setup lang="ts">
import { pages } from '~/utils/site'

usePageSeo(pages['/']!)
</script>

<template>
  <div>
    <section class="hero">
      <h2 class="hero__title">מומחה לתיקון תריסים מתקפלים ללא ארגז</h2>
      <p class="hero__lead">
        אני, משה מאיר, מומחה לתיקון תריסים מתקפלים, עם או בלי ארגז — בגוש דן.
      </p>
      <p class="hero__price">
        <span class="hero__price-amount">280 ₪</span>
        לתריס מתקפל — מחיר סופי, כולל הכל
      </p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
        <NuxtLink to="/prices" class="btn btn-secondary btn-large">פרטי מחירים</NuxtLink>
      </div>
    </section>

    <TrustStrip />

    <article class="category-content">
      <section class="content-section">
        <h2>מה כולל התיקון?</h2>
        <p>
          לא משנה מה התקלקל — חבל קרוע, רצועות קרועות, שלבים שבורים, קפיץ שבור,
          או כולם ביחד — המחיר הוא 280 ₪, כולל הכל.
        </p>
        <p>
          המחיר הוא סופי, אין תוספות באמצע העבודה.<br />
          <strong>לא תיקנתי — לא שילמת!</strong>
        </p>
        <p>
          חשוב מאוד: לפני שמזמינים בעל מקצוע, ודאו שהמחיר שאומרים לכם הוא סופי.
        </p>
      </section>

      <section class="content-section">
        <h2>שירותים נוספים</h2>
        <ul class="service-list">
          <li>החלפת תריסי עץ מתקפלים לתריסי פלסטיק</li>
          <li>תיקון תריסי הזזה — מנופים, שלבים, סגרים, גלגלים, שלות</li>
          <li>תיקון כל מה שקשור לחלונות הזזה</li>
        </ul>
        <p class="content-note">
          לא מתקן תריסי הרמה של חנויות ולא מתקן תריסים חשמליים.
        </p>
        <p>
          <NuxtLink to="/hazaza">מידע על תיקון תריסי הזזה ←</NuxtLink>
          ·
          <NuxtLink to="/mitkapel">מדריך לתריס מתקפל ←</NuxtLink>
        </p>
      </section>

      <section class="cta-panel">
        <h2>צריכים תיקון תריס עכשיו?</h2>
        <p>התקשרו או שלחו הודעה — נתאם ביקור מהיר.</p>
        <div class="hero__actions">
          <CallButton size="large" />
          <CallButton variant="whatsapp" size="large" />
        </div>
      </section>
    </article>
  </div>
</template>
