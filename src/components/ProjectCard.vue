<template>
  <div
    class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
  >
    <div class="p-6">
      <div
        class="mx-auto mb-4 flex h-16 w-16 min-w-[4rem] max-w-[4rem] min-h-[4rem] max-h-[4rem] items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600"
      >
        <span class="text-white text-base font-bold leading-none">{{
          project.title.charAt(0)
        }}</span>
      </div>
      <h3 class="text-xl font-semibold text-gray-800">{{ project.title }}</h3>
      <p class="text-gray-600 mt-2">{{ project.description }}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        <span
          v-for="tech in project.technologies"
          :key="tech"
          class="px-2 py-1 bg-indigo-100 text-indigo-600 text-xs rounded-full"
        >
          {{ tech }}
        </span>
      </div>
      <div class="mt-4 flex justify-between items-center">
        <a
          :href="project.link"
          target="_blank"
          class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
          >View Project →</a
        >
        <a
          :href="project.github"
          target="_blank"
          class="text-gray-500 hover:text-gray-700"
        >
          <IconGithub />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import IconGithub from "./icons/IconGithub.vue";

defineProps({
  project: {
    type: Object,
    required: true,
  },
});
</script>
