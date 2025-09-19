<template>
  <header class="bg-background-primary border-b border-border-primary shadow-soft">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo/Brand -->
        <div class="flex-shrink-0">
          <NuxtLink 
            to="/" 
            class="flex items-center space-x-2 text-text-primary hover:text-primary-500 transition-colors duration-200"
          >
            <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">SC</span>
            </div>
            <span class="font-semibold text-lg">Sistema Cadastro</span>
          </NuxtLink>
        </div>

        <!-- Navigation Links -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-4">
            <NuxtLink
              to="/"
              class="text-text-primary hover:text-primary-500 hover:bg-background-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-primary-500 bg-background-secondary"
            >
              Início
            </NuxtLink>
            <NuxtLink
              to="/NovoCadastro"
              class="text-text-primary hover:text-primary-500 hover:bg-background-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-primary-500 bg-background-secondary"
            >
              Novo Cadastro
            </NuxtLink>
            <NuxtLink
              to="/Login"
              class="text-text-primary hover:text-primary-500 hover:bg-background-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              active-class="text-primary-500 bg-background-secondary"
            >
              Login
            </NuxtLink>
          </div>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button
            @click="toggleMobileMenu"
            class="text-text-primary hover:text-primary-500 hover:bg-background-secondary p-2 rounded-md transition-colors duration-200"
            aria-label="Abrir menu"
          >
            <svg
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                v-if="!isMobileMenuOpen"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <div v-if="isMobileMenuOpen" class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-border-primary">
          <NuxtLink
            to="/"
            @click="closeMobileMenu"
            class="text-text-primary hover:text-primary-500 hover:bg-background-secondary block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
            active-class="text-primary-500 bg-background-secondary"
          >
            Início
          </NuxtLink>
          <NuxtLink
            to="/NovoCadastro"
            @click="closeMobileMenu"
            class="text-text-primary hover:text-primary-500 hover:bg-background-secondary block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
            active-class="text-primary-500 bg-background-secondary"
          >
            Novo Cadastro
          </NuxtLink>
          <NuxtLink
            to="/Login"
            @click="closeMobileMenu"
            class="text-text-primary hover:text-primary-500 hover:bg-background-secondary block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
            active-class="text-primary-500 bg-background-secondary"
          >
            Login
          </NuxtLink>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Estado do menu mobile
const isMobileMenuOpen = ref(false)

// Funções para controlar o menu mobile
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Fechar menu mobile ao clicar fora ou redimensionar a tela
onMounted(() => {
  const handleResize = () => {
    if (window.innerWidth >= 768) {
      isMobileMenuOpen.value = false
    }
  }
  
  window.addEventListener('resize', handleResize)
  
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })
})
</script>
