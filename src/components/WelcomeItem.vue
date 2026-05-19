<template>
  <div class="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition">
    <div class="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
      <slot name="icon"></slot>
    </div>
    <div>
      <h3 class="font-semibold text-gray-800"><slot name="title"></slot></h3>
      <p class="text-gray-600 text-sm"><slot name="description"></slot></p>
    </div>
  </div>
</template>