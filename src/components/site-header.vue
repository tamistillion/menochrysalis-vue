<template>
  <header class="bg-primary-700 text-white">
    <div class="container mx-auto px-4 flex items-center justify-between h-20">
      <router-link to="/" class="flex items-center space-x-2">
        <img src="@/assets/logo.svg" alt="MenoChrysalis" class="h-10" />
      </router-link>

      <nav class="hidden md:flex space-x-6">
        <router-link to="/menopause-academy" class="hover:text-accent-500">Academy</router-link>
        <router-link to="/begin-journey" class="hover:text-accent-500">Begin Journey</router-link>
        <router-link to="/nutrition" class="hover:text-accent-500">Nutrition</router-link>
        <router-link to="/exercise" class="hover:text-accent-500">Exercise</router-link>
        <router-link to="/practitioners" class="hover:text-accent-500">Practitioners</router-link>
        <router-link to="/grannys-sage-advice" class="hover:text-accent-500">Granny's Advice</router-link>
      </nav>

      <!-- mobile hamburger placeholder -->
      <button class="md:hidden">☰</button>
    </div>
  </header>
</template>