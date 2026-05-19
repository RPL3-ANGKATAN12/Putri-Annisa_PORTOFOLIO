<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <main class="flex-grow">
      <router-view />
    </main>
    <footer class="bg-gray-800 text-white py-6">
      <div class="container-custom text-center">
        <p>&copy; {{ currentYear }} Putri Annisa. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import { ref } from 'vue'

const currentYear = ref(new Date().getFullYear())
</script>