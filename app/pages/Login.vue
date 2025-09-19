<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden">
    <!-- Background com gradiente animado -->
    <div class="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"></div>
    
    <!-- Padrão de fundo decorativo -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
      <div class="absolute top-0 right-0 w-96 h-96 bg-secondary-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style="animation-delay: 2s;"></div>
      <div class="absolute bottom-0 left-1/2 w-96 h-96 bg-success-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style="animation-delay: 4s;"></div>
    </div>

    <!-- Conteúdo principal -->
    <div class="relative z-10 w-full max-w-md px-4 sm:px-6 lg:px-8">
      <!-- Logo/Título -->
      <div class="text-center mb-12">
        <div class="flex justify-center mb-6">
          <div class="relative">
            <div class="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-300">
              <span class="text-white font-bold text-2xl">SC</span>
            </div>
            <!-- Efeito de brilho -->
            <div class="absolute inset-0 w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-500 rounded-3xl blur-lg opacity-30 animate-pulse"></div>
          </div>
        </div>
        <h1 class="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
          Sistema Cadastro
        </h1>
        <p class="text-gray-600 text-lg font-medium">
          Acesse sua conta ou crie uma nova
        </p>
      </div>

      <!-- Componente LoginForm -->
      <LoginForm />

      <!-- Links adicionais -->
      <div class="mt-8 text-center">
        <p class="text-sm text-gray-500">
          Ao continuar, você concorda com nossos
          <a href="#" class="text-primary-600 hover:text-primary-500 font-medium transition-colors duration-200">
            Termos de Uso
          </a>
          e
          <a href="#" class="text-primary-600 hover:text-primary-500 font-medium transition-colors duration-200">
            Política de Privacidade
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Imports explícitos
import LoginForm from '~/components/LoginForm.vue'

// Meta tags para SEO
useHead({
  title: 'Login - Sistema de Cadastro',
  meta: [
    { name: 'description', content: 'Faça login ou crie uma nova conta no Sistema de Cadastro' }
  ]
})

// Página sem layout
definePageMeta({
  layout: false
})
</script>