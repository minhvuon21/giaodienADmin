<template>
  <div class="d-flex flex-column min-vh-100">
    <!-- Header -->
    <header>
      <HeaderLayout />
    </header>
    <!-- Main: sidebar + content -->
    <main class="d-flex flex-fill">
      <MenuLayout>
        <RouterView />
      </MenuLayout>
    </main>
  </div>
</template>

<script setup>
import HeaderLayout from '@/admin/layout/HeaderLayout.vue'
import MenuLayout from './MenuLayout.vue'
import { RouterView } from 'vue-router'
</script>

<style scoped>
/* Main */
main {
  flex: 1;
  overflow: hidden; /* tránh scrollbar kép */
}
</style>
