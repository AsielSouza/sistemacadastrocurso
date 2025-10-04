<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <!-- Header da página -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Editar Funcionário</h1>
        <p class="text-gray-600 mt-2">Atualize as informações do funcionário selecionado</p>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="max-w-2xl mx-auto">
        <div class="bg-red-50 border border-red-200 rounded-lg p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800">Erro ao carregar funcionário</h3>
              <p class="text-sm text-red-700 mt-1">{{ error }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Funcionário não encontrado -->
      <div v-else-if="!funcionario" class="max-w-2xl mx-auto">
        <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <svg class="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
            </div>
            <div class="ml-3">
              <h3 class="text-sm font-medium text-yellow-800">Funcionário não encontrado</h3>
              <p class="text-sm text-yellow-700 mt-1">O funcionário solicitado não foi encontrado ou não existe.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Formulário de edição -->
      <div v-else>
        <FormFuncionario
          :isnovo="false"
          :funcionario="funcionario"
          @submit="handleSubmit"
          @cancel="handleCancel"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '~/types/funcionario'

// Composables
const toast = useSimpleToast()
const { funcionarios, buscarFuncionarios, loading } = useFuncionarios()

// Estado da página
const funcionario = ref<Funcionario | null>(null)
const error = ref<string | null>(null)

// Obter ID do funcionário da rota
const route = useRoute()
const funcionarioId = route.params.id ? Number(route.params.id) : null

// Função para encontrar o funcionário na lista
const findFuncionario = () => {
  if (!funcionarioId) {
    error.value = 'ID do funcionário não fornecido'
    return
  }

  const funcionarioEncontrado = funcionarios.value.find(f => f.id === funcionarioId)
  
  if (funcionarioEncontrado) {
    funcionario.value = funcionarioEncontrado
  } else {
    error.value = 'Funcionário não encontrado'
  }
}

// Carregar dados na montagem
onMounted(async () => {
  // Se não há funcionários carregados, buscar primeiro
  if (funcionarios.value.length === 0) {
    const result = await buscarFuncionarios()
    if (!result.success) {
      error.value = result.error || 'Erro ao carregar funcionários'
      return
    }
  }
  
  // Procurar o funcionário
  findFuncionario()
})

// Handlers
const handleSubmit = async (funcionarioAtualizado: Funcionario) => {
  // Navegar para a página inicial após sucesso
  window.location.href = '/'
}

const handleCancel = async () => {
  toast.info('Edição cancelada')
  
  // Navegar de volta para a página inicial
  window.location.href = '/'
}

// Meta da página
useHead({
  title: 'Editar Funcionário - Sistema de Cadastro',
  meta: [
    { name: 'description', content: 'Editar informações de funcionário' }
  ]
})
</script>
