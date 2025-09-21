import { createClient } from '@supabase/supabase-js'
import { ref, readonly } from 'vue'
import type { Funcionario } from '~/types/funcionario'

// Estado global para funcionários
const funcionarios = ref<Funcionario[]>([])
const loading = ref(false)
const error = ref<string | null>(null)

export const useFuncionarios = () => {
  // Configuração do Supabase usando runtimeConfig do Nuxt
  const config = useRuntimeConfig()
  
  const supabaseUrl = config.public.supabaseUrl || process.env.SUPABASE_URL
  const supabaseKey = config.public.supabaseKey || process.env.SUPABASE_KEY

  if (!supabaseUrl || !supabaseKey) {
    console.warn('Variáveis de ambiente SUPABASE_URL e SUPABASE_KEY não encontradas. Crie o arquivo .env com essas variáveis.')
    // Retorna um mock para evitar erro durante desenvolvimento
    return {
      funcionarios: funcionarios,
      loading: readonly(loading),
      error: readonly(error),
      buscarFuncionarios: async () => ({ success: false, error: 'Supabase não configurado' })
    }
  }

  // Cliente Supabase
  const supabase = createClient(supabaseUrl, supabaseKey)

  // Função para buscar todos os funcionários
  const buscarFuncionarios = async () => {
    try {
      loading.value = true
      error.value = null

      const { data, error: fetchError } = await supabase
        .from('funcionarios')
        .select('*')
        .order('nome', { ascending: true })

      if (fetchError) {
        throw fetchError
      }

      funcionarios.value = data || []
      
      return { success: true, data: funcionarios.value }
    } catch (err: any) {
      const errorMessage = err.message || 'Erro ao buscar funcionários'
      error.value = errorMessage
      console.error('Erro ao buscar funcionários:', err)
      
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  return {
    // Estado
    funcionarios: funcionarios,
    loading: readonly(loading),
    error: readonly(error),

    // Métodos
    buscarFuncionarios
  }
}
