<template>
  <div class="py-12">
    <div class="container-custom">
      <h1 class="text-4xl font-bold text-gray-800 text-center mb-4">Contact Me</h1>
      <p class="text-gray-600 text-center max-w-2xl mx-auto mb-12">
        Have a project in mind? Feel free to reach out. I'm always open to discussing new opportunities.
      </p>
      
      <div class="grid md:grid-cols-2 gap-12">
        <!-- Contact Form -->
        <div class="bg-white rounded-xl shadow-md p-6">
          <h2 class="text-2xl font-semibold text-gray-800 mb-6">Send a Message</h2>
          <form @submit.prevent="submitForm">
            <div class="mb-4">
              <label class="block text-gray-700 font-medium mb-2" for="name">Name</label>
              <input 
                type="text" 
                id="name" 
                v-model="form.name"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-medium mb-2" for="email">Email</label>
              <input 
                type="email" 
                id="email" 
                v-model="form.email"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>
            <div class="mb-4">
              <label class="block text-gray-700 font-medium mb-2" for="message">Message</label>
              <textarea 
                id="message" 
                v-model="form.message"
                rows="5"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              class="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              Send Message
            </button>
          </form>
          <p v-if="submitted" class="text-green-600 mt-4 text-center">Message sent successfully!</p>
        </div>
        
        <!-- Contact Info -->
        <div>
          <div class="bg-indigo-50 rounded-xl p-6 mb-6">
            <h2 class="text-2xl font-semibold text-gray-800 mb-6">Get in Touch</h2>
            <div class="space-y-4">
              <div class="flex items-center space-x-3">
                <IconEmail />
                <span class="text-gray-700">putri.annisa@example.com</span>
              </div>
              <div class="flex items-center space-x-3">
                <IconGithub />
                <a href="#" class="text-gray-700 hover:text-indigo-600">github.com/putriannisa</a>
              </div>
              <div class="flex items-center space-x-3">
                <IconLinkedin />
                <a href="#" class="text-gray-700 hover:text-indigo-600">linkedin.com/in/putriannisa</a>
              </div>
            </div>
          </div>
          
          <div class="bg-gray-50 rounded-xl p-6">
            <h3 class="font-semibold text-gray-800 mb-2">Availability</h3>
            <p class="text-gray-600">I'm currently available for freelance work and full-time positions.</p>
            <div class="mt-4">
              <div class="flex items-center space-x-2">
                <div class="w-2 h-2 bg-green-500 rounded-full"></div>
                <span class="text-sm text-gray-600">Open for opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import IconEmail from '../components/icons/IconEmail.vue'
import IconGithub from '../components/icons/IconGithub.vue'
import IconLinkedin from '../components/icons/IconLinkedin.vue'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

const submitForm = () => {
  // Simulate form submission
  console.log('Form submitted:', form.value)
  submitted.value = true
  form.value = { name: '', email: '', message: '' }
  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
</script>