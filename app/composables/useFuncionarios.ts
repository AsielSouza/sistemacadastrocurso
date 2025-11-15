import { createClient } from '@supabase/supabase-js'
import { ref, readonly } from 'vue'
import type { Funcionario, UpdateFuncionarioData } from '~/types/funcionario'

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

  // Função para criar um novo funcionário
  const criarFuncionario = async (dadosFuncionario: any) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: insertError } = await supabase
        .from('funcionarios')
        .insert([dadosFuncionario])
        .select()
        .single()

      if (insertError) {
        throw insertError
      }

      // Adiciona o novo funcionário à lista local
      if (data) {
        funcionarios.value.push(data)
        // Reordena a lista por nome
        funcionarios.value.sort((a, b) => a.nome.localeCompare(b.nome))
      }
      
      return { success: true, data }
    } catch (err: any) {
      let errorMessage = 'Erro ao criar funcionário'
      
      // Tratar erros específicos do Supabase
      if (err.code === '23505') {
        if (err.message.includes('funcionarios_email_key')) {
          errorMessage = 'Este email já está cadastrado no sistema'
        } else if (err.message.includes('funcionarios_nome_key')) {
          errorMessage = 'Este nome já está cadastrado no sistema'
        } else {
          errorMessage = 'Dados duplicados encontrados'
        }
      } else if (err.code === '23502') {
        errorMessage = 'Campos obrigatórios não preenchidos'
      } else if (err.code === '23514') {
        errorMessage = 'Dados inválidos fornecidos'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      error.value = errorMessage
      console.error('Erro ao criar funcionário:', err)
      
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  // Função para atualizar um funcionário existente
  const atualizarFuncionario = async (id: number, dadosAtualizados: UpdateFuncionarioData) => {
    try {
      loading.value = true
      error.value = null

      const { data, error: updateError } = await supabase
        .from('funcionarios')
        .update(dadosAtualizados)
        .eq('id', id)
        .select()
        .single()

      if (updateError) {
        throw updateError
      }

      // Atualiza o funcionário na lista local
      if (data) {
        const index = funcionarios.value.findIndex(f => f.id === id)
        if (index !== -1) {
          funcionarios.value[index] = data
          // Reordena a lista por nome
          funcionarios.value.sort((a, b) => a.nome.localeCompare(b.nome))
        }
      }
      
      return { success: true, data }
    } catch (err: any) {
      let errorMessage = 'Erro ao atualizar funcionário'
      
      // Tratar erros específicos do Supabase
      if (err.code === '23505') {
        if (err.message.includes('funcionarios_email_key')) {
          errorMessage = 'Este email já está cadastrado no sistema'
        } else if (err.message.includes('funcionarios_nome_key')) {
          errorMessage = 'Este nome já está cadastrado no sistema'
        } else {
          errorMessage = 'Dados duplicados encontrados'
        }
      } else if (err.code === '23502') {
        errorMessage = 'Campos obrigatórios não preenchidos'
      } else if (err.code === '23514') {
        errorMessage = 'Dados inválidos fornecidos'
      } else if (err.message) {
        errorMessage = err.message
      }
      
      error.value = errorMessage
      console.error('Erro ao atualizar funcionário:', err)
      
      return { success: false, error: errorMessage }
    } finally {
      loading.value = false
    }
  }

  // Função para deletar um funcionário
  const deletarFuncionario = async (id: number) => {
    try {
      loading.value = true
      error.value = null

      const { error: deleteError } = await supabase
        .from('funcionarios')
        .delete()
        .eq('id', id)

      if (deleteError) {
        throw deleteError
      }

      // Remove o funcionário da lista local
      funcionarios.value = funcionarios.value.filter(f => f.id !== id)
      
      return { success: true }
    } catch (err: any) {
      let errorMessage = 'Erro ao deletar funcionário'
      
      if (err.message) {
        errorMessage = err.message
      }
      
      error.value = errorMessage
      console.error('Erro ao deletar funcionário:', err)
      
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
    buscarFuncionarios,
    criarFuncionario,
    atualizarFuncionario,
    deletarFuncionario
  }
}
