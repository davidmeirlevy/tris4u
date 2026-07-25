<script setup lang="ts">
const title =
  'משה מאיר - תיקון תריסים - תיקון תריסים במרכז תל אביב - תיקון תריסים בת"א'

useHead({ title })
</script>

<template>
  <div class="site-root">
    <header>
      <div class="block-box">
        <h1 style="text-align: center">תריסי משה מאיר</h1>
        <h2 style="text-align: center">
          <NuxtLink to="/">תיקון תריסים</NuxtLink> בת"א
        </h2>
      </div>
      <SiteNav />
    </header>

    <main>
      <slot />
    </main>

    <div class="block-box">
      <p style="text-align: center">
        <strong>מתחייב להיות הוגן, אמין, זול וזריז</strong><br />
        <strong>לא תיקנתי - לא שילמת!</strong>
      </p>
    </div>
  </div>
</template>
