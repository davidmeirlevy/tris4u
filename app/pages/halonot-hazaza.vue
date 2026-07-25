<script setup lang="ts">
import { pages } from '~/utils/site'

usePageSeo(pages['/halonot-hazaza']!)
</script>

<template>
  <article class="category-content">
    <header class="page-header">
      <h1>תיקון חלונות הזזה מאלומיניום</h1>
      <p class="page-header__lead">
        מנעולים, כיוון, גלגלים ומסילות — חלונות שנתקעים או לא נסגרים כראוי
      </p>
    </header>

    <section class="content-section">
      <h2>במה אני מתמחה בחלונות הזזה?</h2>
      <ul class="service-list">
        <li><strong>תיקון חלונות הזזה מאלומיניום</strong> — גלגלים, מסילות, שלות ופרופילים</li>
        <li><strong>תיקון מנעולים לחלונות הזזה</strong> — ידיות, סגרים ומנעולים תקולים</li>
        <li><strong>כיוון ותיקון חלונות שנתקעים</strong> — שחרור, יישור וחזרה לתפקוד תקין</li>
      </ul>
      <p>
        חלון שלא נפתח, לא נסגר, או שמנעולו לא תפקודי — לרוב אפשר לתקן בלי להחליף את
        כל החלון. התקשרו לייעוץ ותיאום ביקור.
      </p>
    </section>

    <section class="content-section">
      <h2>קשר לתריסי הזזה</h2>
      <p>
        בנוסף לחלונות הזזה, אני מתקן גם
        <NuxtLink to="/hazaza">תריסי הזזה במרפסות</NuxtLink>
        — מנופים, שלבים, סגרים, גלגלים ושלות.
      </p>
    </section>

    <ExclusionsCallout />

    <section class="cta-panel">
      <h2>חלון תקוע או מנעול שבור?</h2>
      <p>התקשרו לייעוץ ותיאום ביקור — שירות בגוש דן.</p>
      <div class="hero__actions">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
      </div>
    </section>
  </article>
</template>
