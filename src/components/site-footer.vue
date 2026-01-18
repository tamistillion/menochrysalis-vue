<template>
  <footer class="bg-primary-800 text-primary-100 py-8">
    <div class="container mx-auto px-4 text-sm">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <span>© 2024 MenoChrysalis</span>
        <div class="flex gap-4">
          <router-link to="/privacy-policy" class="hover:text-accent-500">Privacy</router-link>
          <router-link to="/terms-of-service" class="hover:text-accent-500">Terms</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>