<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Container com largura específica para inputs -->
    <div class="max-w-[446px] mx-auto">
    <!-- Abas com design melhorado -->
    <div class="flex mb-6 sm:mb-8 bg-gray-100 rounded-xl p-1">
      <button
        @click="activeTab = 'login'"
        :class="[
          'flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition-all duration-300',
          activeTab === 'login'
            ? 'text-white bg-blue-600 shadow-lg transform scale-105'
            : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
        ]"
      >
        Entrar
      </button>
      <button
        @click="activeTab = 'register'"
        :class="[
          'flex-1 py-3 px-4 text-sm font-semibold rounded-lg transition-all duration-300',
          activeTab === 'register'
            ? 'text-white bg-blue-600 shadow-lg transform scale-105'
            : 'text-gray-600 hover:text-blue-600 hover:bg-white/50'
        ]"
      >
        Criar Conta
      </button>
    </div>

    <!-- Conteúdo das Abas -->
    <div class="space-y-6">
      <!-- Aba de Login -->
      <div v-if="activeTab === 'login'">
        <form @submit.prevent="handleLogin" class="space-y-5 sm:space-y-6">
          <!-- E-mail -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              E-mail
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="loginForm.email"
              type="email"
              placeholder="Digite seu e-mail"
              required
              autocomplete="email"
              size="lg"
            />
          </div>

          <!-- Senha -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              Senha
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="loginForm.password"
              type="password"
              placeholder="Digite sua senha"
              required
              autocomplete="current-password"
              size="lg"
            />
          </div>

          <!-- Mensagens de Feedback -->
          <div v-if="loginError" class="p-4 bg-red-50 border-l-4 border-red-400 rounded-lg">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p class="text-sm font-medium text-red-800">{{ loginError }}</p>
            </div>
          </div>

          <div v-if="loginSuccess" class="p-4 bg-green-50 border-l-4 border-green-400 rounded-lg">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p class="text-sm font-medium text-green-800">{{ loginSuccess }}</p>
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
              class="py-4 text-base font-semibold"
            >
              <span v-if="loading">Entrando...</span>
              <span v-else>Entrar</span>
            </Button>
          </div>
          </form>
        </div>

      <!-- Aba de Criar Conta -->
      <div v-if="activeTab === 'register'">
        <form @submit.prevent="handleRegister" class="space-y-5 sm:space-y-6">
          <!-- Nome -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              Nome
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="registerForm.name"
              type="text"
              placeholder="Digite seu nome completo"
              required
              autocomplete="name"
              size="lg"
            />
          </div>

          <!-- E-mail -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              E-mail
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="registerForm.email"
              type="email"
              placeholder="Digite seu e-mail"
              required
              autocomplete="email"
              size="lg"
            />
          </div>

          <!-- Senha -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              Senha
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="registerForm.password"
              type="password"
              placeholder="Digite sua senha"
              required
              autocomplete="new-password"
              size="lg"
            />
          </div>

          <!-- Confirmar Senha -->
          <div>
            <label class="block text-sm font-semibold text-gray-800 mb-3">
              Confirmar Senha
              <span class="text-red-500 ml-1">*</span>
            </label>
            <Input
              v-model="registerForm.confirmPassword"
              type="password"
              placeholder="Confirme sua senha"
              required
              autocomplete="new-password"
              size="lg"
            />
          </div>

          <!-- Mensagens de Feedback -->
          <div v-if="registerError" class="p-4 bg-red-50 border-l-4 border-red-400 rounded-lg">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-red-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p class="text-sm font-medium text-red-800">{{ registerError }}</p>
            </div>
          </div>

          <div v-if="registerSuccess" class="p-4 bg-green-50 border-l-4 border-green-400 rounded-lg">
            <div class="flex items-center">
              <svg class="w-5 h-5 text-green-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <p class="text-sm font-medium text-green-800">{{ registerSuccess }}</p>
            </div>
          </div>

          <!-- Botão de Criar Conta -->
          <div class="pt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              full-width
              :disabled="loading"
              class="py-4 text-base font-semibold"
            >
              <span v-if="loading">Criando conta...</span>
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
      } else if (result.error?.includes('credenciais') || result.error?.includes('Invalid login credentials')) {
        loginError.value = 'Credenciais inválidas. Verifique seu e-mail e senha.'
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