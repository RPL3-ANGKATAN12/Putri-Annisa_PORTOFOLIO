<template>
  <header class="bg-white shadow-sm sticky top-0 z-50">
    <nav class="container-custom py-4 flex justify-between items-center">
      <div class="flex items-center space-x-2">
        <img
          :src="logo"
          alt="Logo"
          style="width:32px;height:32px;"
        />
        <span class="font-bold text-xl text-indigo-600">Portofolio</span>
      </div>

      <div class="hidden md:flex space-x-8">
        <router-link
          to="/"
          class="text-gray-700 hover:text-indigo-600 transition"
          active-class="text-indigo-600 font-semibold"
          >Home</router-link
        >
        <router-link
          to="/projects"
          class="text-gray-700 hover:text-indigo-600 transition"
          active-class="text-indigo-600 font-semibold"
          >Projects</router-link
        >
        <router-link
          to="/contact"
          class="text-gray-700 hover:text-indigo-600 transition"
          active-class="text-indigo-600 font-semibold"
          >Contact</router-link
        >
      </div>

      <button @click="toggleMenu" class="md:hidden text-gray-700">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          class="w-6 h-6"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </nav>

    <!-- Mobile menu -->
    <div
      v-if="isMenuOpen"
      class="md:hidden bg-white border-t py-4 px-4 flex flex-col space-y-3"
    >
      <router-link
        to="/"
        @click="closeMenu"
        class="text-gray-700 hover:text-indigo-600"
        active-class="text-indigo-600 font-semibold"
        >Home</router-link
      >
      <router-link
        to="/projects"
        @click="closeMenu"
        class="text-gray-700 hover:text-indigo-600"
        active-class="text-indigo-600 font-semibold"
        >Projects</router-link
      >
      <router-link
        to="/contact"
        @click="closeMenu"
        class="text-gray-700 hover:text-indigo-600"
        active-class="text-indigo-600 font-semibold"
        >Contact</router-link
      >
    </div>
  </header>
</template>

<script setup>
import logo from "../assets/logo.svg";
import { ref } from "vue";

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>
