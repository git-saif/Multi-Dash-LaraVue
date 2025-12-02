<template>
  <div class="min-h-screen bg-black text-white flex flex-col">
    <!-- Header -->
    <header class="border-b border-gray-800 px-4 py-3 flex items-center justify-between">
      <h1 class="text-3xl font-bold">Screen Panel</h1>
      <nav class="flex gap-4 text-sm">
        <RouterLink to="/" class="hover:underline">QR Code</RouterLink>
        <RouterLink to="/countdown" class="hover:underline">Countdown</RouterLink>
        <RouterLink to="/winners" class="hover:underline">Winners</RouterLink>
      </nav>
    </header>

    <!-- Main content -->
    <main class="p-6 flex-1">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>
