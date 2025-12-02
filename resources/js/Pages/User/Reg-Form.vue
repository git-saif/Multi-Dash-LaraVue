<template>
  <div class="max-w-md mx-auto bg-slate-800 p-6 rounded-xl shadow">
    <h2 class="text-xl font-semibold mb-4">Registration Form</h2>
    <form class="space-y-3">
      <input
        type="text"
        placeholder="Name"
        class="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-emerald-500/60"
      />
      <input
        type="tel"
        placeholder="Mobile"
        class="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring focus:ring-emerald-500/60"
      />
      <button
        type="button"
        class="w-full rounded-lg bg-emerald-500 px-3 py-2 text-sm font-semibold hover:bg-emerald-600"
      >
        Submit
      </button>
    </form>
  </div>
</template>

<script setup>
</script>
