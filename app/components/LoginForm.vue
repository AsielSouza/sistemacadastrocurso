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

            <!-- Mensagens de Feedback -->
            <div v-if="loginError" class="p-4 bg-danger-50 border border-danger-200 rounded-lg">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-danger-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-sm text-danger-700">{{ loginError }}</p>
              </div>
            </div>

            <div v-if="loginSuccess" class="p-4 bg-success-50 border border-success-200 rounded-lg">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-success-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-sm text-success-700">{{ loginSuccess }}</p>
              </div>
            </div>

            <!-- Botão de Login -->
            <div class="pt-6">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                full-width
                :disabled="loading"
              >
                <span v-if="loading" class="flex items-center justify-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Entrando...
                </span>
                <span v-else>Entrar na Conta</span>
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
            <!-- Nome -->
            <div class="space-y-3">
              <label class="block text-sm font-semibold text-gray-700 mb-3">
                Nome <span class="text-danger-500">*</span>
              </label>
              <Input
                v-model="registerForm.name"
                type="text"
                placeholder="Digite seu nome completo"
                required
                autocomplete="name"
                size="md"
              />
            </div>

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

            <!-- Mensagens de Feedback para Registro -->
            <div v-if="registerError" class="p-4 bg-danger-50 border border-danger-200 rounded-lg">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-danger-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-sm text-danger-700">{{ registerError }}</p>
              </div>
            </div>

            <div v-if="registerSuccess" class="p-4 bg-success-50 border border-success-200 rounded-lg">
              <div class="flex items-center">
                <svg class="w-5 h-5 text-success-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p class="text-sm text-success-700">{{ registerSuccess }}</p>
              </div>
            </div>

            <!-- Botão de Criar Conta -->
            <div class="pt-6">
              <Button
                type="submit"
                variant="success"
                size="lg"
                full-width
                :disabled="loading"
              >
                <span v-if="loading" class="flex items-center justify-center">
                  <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Criando conta...
                </span>
                <span v-else>Criar Conta</span>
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
import { useAuth } from '~/composables/useAuth'

// Composable de autenticação
const { login, register, loading, error } = useAuth()

// Estado das abas
const activeTab = ref<'login' | 'register'>('login')

// Estado local para feedback
const loginError = ref('')
const loginSuccess = ref('')
const registerError = ref('')
const registerSuccess = ref('')

// Formulário de Login
const loginForm = reactive({
  email: '',
  password: ''
})

// Formulário de Registro
const registerForm = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

// Função para validar email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(email)
}

// Função para validar senha
const isValidPassword = (password: string): boolean => {
  return typeof password === 'string' && password.trim().length > 0
}

// Handler do login
const handleLogin = async () => {
  try {
    // Limpar mensagens anteriores
    loginError.value = ''
    loginSuccess.value = ''

    // Validação de campos obrigatórios
    if (!loginForm.email.trim()) {
      loginError.value = 'Por favor, informe seu e-mail'
      return
    }

    if (!loginForm.password.trim()) {
      loginError.value = 'Por favor, informe sua senha'
      return
    }

    // Validação de formato de email
    if (!isValidEmail(loginForm.email)) {
      loginError.value = 'Por favor, informe um e-mail válido'
      return
    }

    // Validação de senha
    if (!isValidPassword(loginForm.password)) {
      loginError.value = 'Por favor, informe uma senha válida'
      return
    }

    // Tentar fazer login
    const result = await login(loginForm.email.trim(), loginForm.password)

    if (result.success) {
      loginSuccess.value = 'Login realizado com sucesso! Redirecionando...'
      // Limpar formulário
      loginForm.email = ''
      loginForm.password = ''
      
      // O redirecionamento é feito automaticamente no composable useAuth
    } else {
      // Mensagens de erro específicas baseadas no tipo de erro
      if (result.error?.includes('email') || result.error?.includes('usuário')) {
        loginError.value = 'E-mail não encontrado. Verifique se o e-mail está correto.'
      } else if (result.error?.includes('senha') || result.error?.includes('password')) {
        loginError.value = 'Senha incorreta. Verifique se a senha está correta.'
      } else if (result.error?.includes('credenciais')) {
        loginError.value = 'E-mail ou senha incorretos. Verifique suas credenciais.'
      } else {
        loginError.value = result.error || 'Erro ao fazer login. Tente novamente.'
      }
    }
  } catch (err: any) {
    console.error('Erro no login:', err)
    loginError.value = 'Erro de conexão. Verifique sua internet e tente novamente.'
  }
}

// Handler do registro
const handleRegister = async () => {
  try {
    // Limpar mensagens anteriores
    registerError.value = ''
    registerSuccess.value = ''

    // Validação de campos obrigatórios
    if (!registerForm.name.trim()) {
      registerError.value = 'Por favor, informe seu nome'
      return
    }

    if (!registerForm.email.trim()) {
      registerError.value = 'Por favor, informe seu e-mail'
      return
    }

    if (!registerForm.password.trim()) {
      registerError.value = 'Por favor, informe uma senha'
      return
    }

    if (!registerForm.confirmPassword.trim()) {
      registerError.value = 'Por favor, confirme sua senha'
      return
    }

    // Validação de formato de email
    if (!isValidEmail(registerForm.email)) {
      registerError.value = 'Por favor, informe um e-mail válido'
      return
    }

    // Validação de senha
    if (!isValidPassword(registerForm.password)) {
      registerError.value = 'Por favor, informe uma senha válida'
      return
    }

    // Validação de confirmação de senha
    if (registerForm.password !== registerForm.confirmPassword) {
      registerError.value = 'As senhas não coincidem'
      return
    }

    // Validação de tamanho mínimo da senha
    if (registerForm.password.length < 6) {
      registerError.value = 'A senha deve ter pelo menos 6 caracteres'
      return
    }

    // Tentar criar conta
    const result = await register(
      registerForm.email.trim(),
      registerForm.password,
      registerForm.name.trim()
    )

    if (result.success) {
      registerSuccess.value = 'Conta criada com sucesso! Verifique seu email para confirmar a conta.'
      
      // Limpar formulário
      registerForm.name = ''
      registerForm.email = ''
      registerForm.password = ''
      registerForm.confirmPassword = ''
      
      // Opcional: mudar para aba de login após sucesso
      setTimeout(() => {
        activeTab.value = 'login'
        registerSuccess.value = ''
      }, 3000)
    } else {
      // Mensagens de erro específicas baseadas no tipo de erro
      if (result.error?.includes('already registered') || result.error?.includes('already exists')) {
        registerError.value = 'Este e-mail já está cadastrado. Tente fazer login.'
      } else if (result.error?.includes('invalid email')) {
        registerError.value = 'E-mail inválido. Verifique se o e-mail está correto.'
      } else if (result.error?.includes('password')) {
        registerError.value = 'Senha muito fraca. Use pelo menos 6 caracteres.'
      } else {
        registerError.value = result.error || 'Erro ao criar conta. Tente novamente.'
      }
    }
  } catch (err: any) {
    console.error('Erro no registro:', err)
    registerError.value = 'Erro de conexão. Verifique sua internet e tente novamente.'
  }
}
</script>