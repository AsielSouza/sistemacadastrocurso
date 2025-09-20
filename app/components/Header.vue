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
            
            <!-- Menu condicional baseado no status de autenticação -->
            <template v-if="!isAuthenticated">
              <NuxtLink
                to="/Login"
                class="text-text-primary hover:text-primary-500 hover:bg-background-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                active-class="text-primary-500 bg-background-secondary"
              >
                Login
              </NuxtLink>
            </template>
            
            <template v-else>
              <!-- Menu do usuário logado -->
              <div class="flex items-center space-x-4">
                <span class="text-text-primary text-sm">
                  Olá, {{ user?.email?.split('@')[0] || 'Usuário' }}
                </span>
                <button
                  @click="handleLogout"
                  :disabled="loading"
                  class="text-danger-500 hover:text-danger-600 hover:bg-danger-50 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                >
                  <svg 
                    v-if="loading" 
                    class="animate-spin h-4 w-4" 
                    fill="none" 
                    viewBox="0 0 24 24"
                  >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg 
                    v-else 
                    class="h-4 w-4" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                  </svg>
                  <span>{{ loading ? 'Saindo...' : 'Sair' }}</span>
                </button>
              </div>
            </template>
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
          
          <!-- Menu condicional para mobile baseado no status de autenticação -->
          <template v-if="!isAuthenticated">
            <NuxtLink
              to="/Login"
              @click="closeMobileMenu"
              class="text-text-primary hover:text-primary-500 hover:bg-background-secondary block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
              active-class="text-primary-500 bg-background-secondary"
            >
              Login
            </NuxtLink>
          </template>
          
          <template v-else>
            <!-- Menu do usuário logado no mobile -->
            <div class="px-3 py-2 border-t border-border-primary mt-2 pt-3">
              <div class="text-text-primary text-sm mb-3">
                Olá, {{ user?.email?.split('@')[0] || 'Usuário' }}
              </div>
              <button
                @click="handleLogout"
                :disabled="loading"
                class="text-danger-500 hover:text-danger-600 hover:bg-danger-50 w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <svg 
                  v-if="loading" 
                  class="animate-spin h-5 w-5" 
                  fill="none" 
                  viewBox="0 0 24 24"
                >
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg 
                  v-else 
                  class="h-5 w-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                </svg>
                <span>{{ loading ? 'Saindo...' : 'Sair' }}</span>
              </button>
            </div>
          </template>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuth } from '~/composables/useAuth'

// Composable de autenticação
const auth = useAuth()
const { user, isAuthenticated, loading, logout } = auth

// Estado do menu mobile
const isMobileMenuOpen = ref(false)

// Funções para controlar o menu mobile
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Handler para logout
const handleLogout = async () => {
  try {
    await logout()
    closeMobileMenu() // Fechar menu mobile após logout
  } catch (error) {
    console.error('Erro ao fazer logout:', error)
  }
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
