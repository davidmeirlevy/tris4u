<script setup lang="ts">
import { pages, site } from '~/utils/site'

usePageSeo(pages['/contact']!)
</script>

<template>
  <article class="category-content centered">
    <header class="page-header">
      <h1>צרו קשר</h1>
      <p class="page-header__lead">הזמינו תיקון תריס — שירות מהיר בגוש דן</p>
    </header>

    <section class="contact-card">
      <h2>טלפון להזמנות</h2>
      <CallButton size="large" />
      <CallButton variant="whatsapp" size="large" />
    </section>

    <section class="content-section">
      <h2>אזור שירות</h2>
      <p>גוש דן — תל אביב והסביבה</p>
    </section>

    <section class="content-section">
      <h2>לפני שמזמינים</h2>
      <p>
        ודאו שהמחיר שמציעים לכם הוא סופי. אצלי — {{ site.priceLabelWithTotal }} לתריס מתקפל, כולל הכל,
        בלי תוספות.
      </p>
      <p>
        <NuxtLink to="/shirutim">במה אני מתמחה ←</NuxtLink>
        ·
        <NuxtLink to="/prices">ראו פרטי מחירים ←</NuxtLink>
      </p>
    </section>

    <ExclusionsCallout />
  </article>
</template>
