<script setup lang="ts">
const route = useRoute()
const isOpen = ref(false)

const links = [
  { to: '/', label: 'דף הבית' },
  { to: '/shirutim', label: 'שירותים' },
  { to: '/prices', label: 'מחירים' },
  { to: '/mitkapel', label: 'תריס מתקפל' },
  { to: '/halonot-hazaza', label: 'חלונות הזזה' },
  { to: '/hazaza', label: 'תריסי הזזה' },
  { to: '/contact', label: 'צרו קשר' },
] as const

function closeMenu() {
  isOpen.value = false
}

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

watch(() => route.path, closeMenu)

watch(isOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="site-nav-wrap">
    <button
      type="button"
      class="site-nav__toggle"
      :aria-expanded="isOpen"
      aria-controls="site-nav-menu"
      @click="toggleMenu"
    >
      <span
        class="site-nav__toggle-icon"
        :class="{ 'site-nav__toggle-icon--open': isOpen }"
        aria-hidden="true"
      >
        <span />
        <span />
        <span />
      </span>
      <span class="visually-hidden">{{ isOpen ? 'סגור תפריט' : 'פתח תפריט' }}</span>
    </button>

    <div
      v-if="isOpen"
      class="site-nav__backdrop"
      aria-hidden="true"
      @click="closeMenu"
    />

    <nav
      id="site-nav-menu"
      class="site-nav"
      :class="{ 'site-nav--open': isOpen }"
      aria-label="ניווט ראשי"
    >
      <ul class="site-nav__list">
        <li v-for="link in links" :key="link.to">
          <NuxtLink
            :to="link.to"
            class="site-nav__link"
            active-class="site-nav__link--active"
            exact-active-class="site-nav__link--active"
            @click="closeMenu"
          >
            {{ link.label }}
          </NuxtLink>
        </li>
      </ul>

      <div class="site-nav__mobile-cta">
        <CallButton size="large" />
        <CallButton variant="whatsapp" size="large" />
      </div>
    </nav>
  </div>
</template>
