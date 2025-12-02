<template>
  <div class="min-h-screen bg-slate-950 text-slate-50">
    <header class="border-b border-slate-800 px-4 py-3 flex items-center justify-between">
      <h1 class="text-3xl font-semibold">Admin Panel</h1>
      <nav class="flex gap-3 text-sm">
        <RouterLink to="/" class="hover:underline">Dashboard</RouterLink>
        <RouterLink to="/participants" class="hover:underline">Participants</RouterLink>
        <RouterLink to="/countdown" class="hover:underline">Countdown</RouterLink>
      </nav>
    </header>

    <main class="p-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
</script>
