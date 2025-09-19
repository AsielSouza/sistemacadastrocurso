<template>
  <div class="min-h-screen flex flex-col bg-background-secondary">
    <!-- Header no topo -->
    <Header />
    
    <!-- Conteúdo principal -->
    <main class="flex-1">
      <slot />
    </main>
    
    <!-- Footer na base -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
// Os componentes serão auto-importados pelo Nuxt
</script>
