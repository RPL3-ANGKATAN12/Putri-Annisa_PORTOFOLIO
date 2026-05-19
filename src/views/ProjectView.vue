<template>
  <div class="py-12">
    <div class="container-custom">
      <h1 class="text-4xl font-bold text-gray-800 text-center mb-4">My Projects</h1>
      <p class="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        Here are some of the projects I've worked on. Each project represents different skills and technologies.
      </p>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ProjectCard v-for="project in projects" :key="project.id" :project="project" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'

const projects = ref([
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce website with product filtering, cart, and checkout system. Integrated with Stripe for payments.',
    technologies: ['Vue 3', 'Pinia', 'Tailwind CSS', 'Stripe API'],
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Productivity app for managing tasks with drag-and-drop, deadlines, and real-time updates using Firebase.',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
    link: '#',
    github: '#'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio website built with Vue 3 and Tailwind CSS. Responsive and modern design.',
    technologies: ['Vue 3', 'Vue Router', 'Tailwind CSS'],
    link: '#',
    github: '#'
  },
  {
    id: 4,
    title: 'Weather App',
    description: 'Weather application that shows current weather and 5-day forecast using OpenWeatherMap API.',
    technologies: ['JavaScript', 'Axios', 'CSS3'],
    link: '#',
    github: '#'
  },
  {
    id: 5,
    title: 'Blog CMS',
    description: 'Content management system for blogs with markdown support and admin dashboard.',
    technologies: ['Vue 3', 'Vuex', 'Node.js', 'MongoDB'],
    link: '#',
    github: '#'
  },
  {
    id: 6,
    title: 'Movie Database',
    description: 'Movie discovery app using TMDB API. Features search, filters, and detailed movie pages.',
    technologies: ['Vue 3', 'Composition API', 'Axios'],
    link: '#',
    github: '#'
  }
])
</script>