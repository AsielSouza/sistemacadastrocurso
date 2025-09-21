import { createClient, type User } from '@supabase/supabase-js'
import { ref, computed, readonly } from 'vue'

// Estado global da autenticação
const user = ref<User | null>(null)
const loading = ref(false)
const error = ref<string | null>(null)

export const useAuth = () => {
  // Configuração do Supabase usando runtimeConfig do Nuxt
  const config = useRuntimeConfig()
  
  const supabaseUrl = config.public.supabaseUrl || process.env.SUPABASE_URL
  const supabaseKey = config.public.supabaseKey || process.env.SUPABASE_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.warn('Variáveis de ambiente SUPABASE_URL e SUPABASE_KEY não encontradas. Crie o arquivo .env com essas variáveis.')
    // Retorna um mock para evitar erro durante desenvolvimento
    return {
      user: readonly(user),
      loading: readonly(loading),
      error: readonly(error),
      isAuthenticated: computed(() => false),
      login: async () => ({ success: false, error: 'Supabase não configurado' }),
      register: async () => ({ success: false, error: 'Supabase não configurado' }),
      logout: async () => ({ success: false, error: 'Supabase não configurado' }),
      getCurrentUser: async () => null,
      initAuthListener: () => {}
    }
  }

  // Cliente Supabase
  const supabase = createClient(supabaseUrl, supabaseKey)
  // Computed para verificar se o usuário está logado
  const isAuthenticated = computed(() => !!user.value)

  // Função para fazer login
  const login = async (email: string, password: string) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (authError) {
        throw authError
      }

      user.value = data.user
      
      // Redirecionar automaticamente para o index após login bem-sucedido
      await navigateTo('/')
      
      return { success: true, user: data.user }
    } catch (err: any) {
      // Traduzir mensagens de erro comuns do Supabase
      let errorMessage = err.message || 'Erro ao fazer login'
      
      if (errorMessage.includes('Invalid login credentials')) {
        errorMessage = 'Credenciais inválidas'
      } else if (errorMessage.includes('Email not confirmed')) {
        errorMessage = 'E-mail não confirmado. Verifique sua caixa de entrada.'
      } else if (errorMessage.includes('Too many requests')) {
        errorMessage = 'Muitas tentativas. Aguarde alguns minutos e tente novamente.'
      }
      
      error.value = errorMessage
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Função para criar conta (registro)
  const register = async (email: string, password: string, name: string) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name
          }
        }
      })

      if (authError) {
        throw authError
      }

      // Não fazer login automático após registro
      // O usuário precisará confirmar o email primeiro
      
      return { 
        success: true, 
        user: data.user,
        message: 'Conta criada com sucesso! Verifique seu email para confirmar a conta.'
      } as { success: true; user: any; message: string }
    } catch (err: any) {
      // Traduzir mensagens de erro comuns do Supabase
      let errorMessage = err.message || 'Erro ao criar conta'
      
      if (errorMessage.includes('User already registered')) {
        errorMessage = 'Este e-mail já está cadastrado'
      } else if (errorMessage.includes('Invalid email')) {
        errorMessage = 'E-mail inválido'
      } else if (errorMessage.includes('Password should be at least')) {
        errorMessage = 'A senha deve ter pelo menos 6 caracteres'
      } else if (errorMessage.includes('Too many requests')) {
        errorMessage = 'Muitas tentativas. Aguarde alguns minutos e tente novamente.'
      }
      
      error.value = errorMessage
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Função para fazer logout
  const logout = async () => {
    try {
      loading.value = true
      error.value = null

      const { error: authError } = await supabase.auth.signOut()

      if (authError) {
        throw authError
      }

      user.value = null
      
      // Redirecionar automaticamente para a página de login após logout
      await navigateTo('/login')
      
      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Erro ao fazer logout'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  // Função para obter o usuário atual
  const getCurrentUser = async () => {
    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      user.value = currentUser
      return currentUser
    } catch (err: any) {
      error.value = err.message || 'Erro ao obter usuário atual'
      return null
    }
  }

  // Listener para mudanças de autenticação
  const initAuthListener = () => {
    supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        user.value = session?.user || null
      } else if (event === 'SIGNED_OUT') {
        user.value = null
      }
    })
  }

  // Inicializar listener na primeira chamada
  if (typeof window !== 'undefined') {
    initAuthListener()
  }

  return {
    // Estado
    user: readonly(user),
    loading: readonly(loading),
    error: readonly(error),
    isAuthenticated,

    // Métodos
    login,
    register,
    logout,
    getCurrentUser,
    initAuthListener
  }
}
