<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
    <!-- Container responsivo -->
    <div class="w-full max-w-md sm:max-w-lg lg:max-w-2xl xl:max-w-3xl">
      <!-- Container principal com melhor proporção -->
      <div class="bg-white rounded-3xl shadow-2xl border border-gray-200/50 overflow-hidden">
        <!-- Header com design melhorado -->
        <div class="text-center py-6 sm:py-8 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
          <h1 class="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-2">Sistema de Cadastro</h1>
          <p class="text-gray-600 text-sm sm:text-base">Acesse sua conta ou crie uma nova</p>
        </div>

        <!-- Container do formulário com padding responsivo -->
        <div class="p-6 sm:p-8 lg:p-10">
          <LoginForm />
        </div>

        <!-- Footer melhorado -->
        <div class="text-center py-4 sm:py-6 border-t border-gray-100 bg-gray-50/50">
          <p class="text-xs sm:text-sm text-gray-500">
            © 2024 Sistema de Cadastro. Todos os direitos reservados.
          </p>
        </div>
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