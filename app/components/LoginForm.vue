<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Container do Formulário -->
    <div class="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
      <!-- Abas -->
      <div class="flex bg-gradient-to-r from-gray-50 to-gray-100/50">
        <button
          @click="activeTab = 'login'"
          :class="[
            'flex-1 px-6 py-5 text-base font-semibold transition-all duration-300 relative',
            activeTab === 'login'
              ? 'text-primary-600 bg-white shadow-lg border-b-2 border-primary-500'
              : 'text-gray-600 hover:text-primary-500 hover:bg-white/50'
          ]"
        >
          <span class="relative z-10">Entrar</span>
          <div
            v-if="activeTab === 'login'"
            class="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-600/5"
          ></div>
        </button>
        <button
          @click="activeTab = 'register'"
          :class="[
            'flex-1 px-6 py-5 text-base font-semibold transition-all duration-300 relative',
            activeTab === 'register'
              ? 'text-primary-600 bg-white shadow-lg border-b-2 border-primary-500'
              : 'text-gray-600 hover:text-primary-500 hover:bg-white/50'
          ]"
        >
          <span class="relative z-10">Criar Conta</span>
          <div
            v-if="activeTab === 'register'"
            class="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-600/5"
          ></div>
        </button>
      </div>

      <!-- Conteúdo das Abas -->
      <div class="p-8 bg-gradient-to-br from-white to-gray-50/30">
        <!-- Aba de Login -->
        <div v-if="activeTab === 'login'" class="space-y-6">
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Bem-vindo de volta</h2>
            <p class="text-gray-600 text-sm">
              Entre com suas credenciais para acessar sua conta
            </p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-7">
            <!-- E-mail -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                E-mail <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="loginForm.email"
                type="email"
                placeholder="Digite seu e-mail"
                required
                autocomplete="email"
                size="md"
              />
            </div>

            <!-- Senha -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                Senha <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="loginForm.password"
                type="password"
                placeholder="Digite sua senha"
                required
                autocomplete="current-password"
                size="md"
              />
            </div>

            <!-- Botão de Login -->
            <div class="pt-6">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                full-width
              >
                Entrar na Conta
              </Button>
            </div>
          </form>
        </div>

        <!-- Aba de Criar Conta -->
        <div v-if="activeTab === 'register'" class="space-y-6">
          <div class="text-center mb-8">
            <div class="w-16 h-16 bg-gradient-to-br from-success-500 to-success-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Criar nova conta</h2>
            <p class="text-gray-600 text-sm">
              Preencha os dados abaixo para criar sua conta
            </p>
          </div>

          <form @submit.prevent="handleRegister" class="space-y-7">
            <!-- E-mail -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                E-mail <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="registerForm.email"
                type="email"
                placeholder="Digite seu e-mail"
                required
                autocomplete="email"
                size="md"
              />
            </div>

            <!-- Senha -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                Senha <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="registerForm.password"
                type="password"
                placeholder="Digite sua senha"
                required
                autocomplete="new-password"
                size="md"
              />
            </div>

            <!-- Confirmar Senha -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                Confirmar Senha <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="registerForm.confirmPassword"
                type="password"
                placeholder="Confirme sua senha"
                required
                autocomplete="new-password"
                size="md"
              />
            </div>

            <!-- Botão de Criar Conta -->
            <div class="pt-6">
              <Button
                type="submit"
                variant="success"
                size="lg"
                full-width
              >
                Criar Conta
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import Input from '~/components/Input.vue'
import Button from '~/components/Button.vue'

// Estado das abas
const activeTab = ref<'login' | 'register'>('login')

// Formulário de Login
const loginForm = reactive({
  email: '',
  password: ''
})

// Formulário de Registro
const registerForm = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

// Handlers dos formulários (apenas para evitar erros de console)
const handleLogin = () => {
  console.log('Login form submitted:', loginForm)
  // Implementar lógica de login posteriormente
}

const handleRegister = () => {
  console.log('Register form submitted:', registerForm)
  // Implementar lógica de registro posteriormente
}
</script>