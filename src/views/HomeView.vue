<template>
  <main>
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-20">
      <div class="container-custom text-center">
        <h1 class="text-5xl font-bold mb-4">Hi, I'm {{ name }}</h1>
        <p class="text-xl text-indigo-100 max-w-2xl mx-auto">{{ title }}</p>
        <div class="mt-8 flex justify-center space-x-4">
          <router-link to="/projects" class="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">
            View Projects
          </router-link>
          <router-link to="/contact" class="border-2 border-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition">
            Contact Me
          </router-link>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="py-16">
      <div class="container-custom">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-bold text-gray-800 mb-4">About Me</h2>
            <p class="text-gray-600 mb-4">
              I'm a frontend developer with 3+ years of experience building modern web applications.
              Passionate about creating beautiful, responsive, and user-friendly interfaces.
            </p>
            <p class="text-gray-600">
              Currently exploring Vue.js ecosystem and Tailwind CSS. Always eager to learn new technologies
              and take on challenging projects.
            </p>
          </div>
          <div class="bg-gray-100 rounded-xl p-6">
            <h3 class="font-semibold text-gray-800 mb-3">Skills & Technologies</h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="skill in skills" :key="skill" class="px-3 py-1 bg-white rounded-full text-sm text-gray-700 shadow-sm">
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Projects -->
    <section class="bg-gray-50 py-16">
      <div class="container-custom">
        <h2 class="text-3xl font-bold text-gray-800 text-center mb-12">Featured Projects</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard v-for="project in featuredProjects" :key="project.id" :project="project" />
        </div>
        <div class="text-center mt-10">
          <router-link to="/projects" class="text-indigo-600 font-semibold hover:underline">View All Projects →</router-link>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import ProjectCard from '../components/ProjectCard.vue'

const name = ref('Putri Annisa')
const title = ref('Frontend Developer & UI Enthusiast')

const skills = ref([
  'Vue.js', 'React', 'JavaScript', 'TypeScript', 
  'Tailwind CSS', 'Node.js', 'Git', 'Figma'
])

const featuredProjects = ref([
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A modern e-commerce website with product filtering, cart, and checkout.',
    technologies: ['Vue 3', 'Pinia', 'Tailwind CSS'],
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Productivity app for managing tasks with drag-and-drop and real-time updates.',
    technologies: ['React', 'Firebase', 'Tailwind'],
    link: '#',
    github: '#'
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Personal portfolio showcasing projects and skills.',
    technologies: ['Vue 3', 'Vue Router', 'Tailwind CSS'],
    link: '#',
    github: '#'
  }
])
</script>