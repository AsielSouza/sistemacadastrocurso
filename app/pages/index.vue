<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Page Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 mb-2">Lista de Funcionários</h1>
      <p class="text-gray-600">Gerencie os funcionários cadastrados no sistema</p>
    </div>

    <!-- Funcionários Table Component -->
    <FuncionariosTable
      :funcionarios="funcionarios"
      :loading="loading"
      :error="error"
      @delete="handleDeleteFuncionario"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import FuncionariosTable from '~/components/FuncionariosTable.vue'

// Composable para gerenciar funcionários
const { funcionarios, loading, error, buscarFuncionarios, deletarFuncionario } = useFuncionarios()

// Toast para notificações
const { success, error: showError } = useSimpleToast()

// Handler para deletar funcionário
const handleDeleteFuncionario = async (funcionarioId: number) => {
  if (!deletarFuncionario) {
    showError('Funcionalidade não disponível - Supabase não configurado')
    return
  }

  try {
    const result = await deletarFuncionario(funcionarioId)
    
    if (result.success) {
      success('Funcionário excluído com sucesso!')
    } else {
      showError(result.error || 'Erro ao excluir funcionário')
    }
  } catch (error) {
    console.error('Erro ao deletar funcionário:', error)
    showError('Erro inesperado ao excluir funcionário')
  }
}

// Meta tags para SEO
useHead({
  title: 'Lista de Funcionários - Sistema de Cadastro',
  meta: [
    { name: 'description', content: 'Lista completa de funcionários cadastrados no sistema' }
  ]
})

// Define o layout a ser usado
definePageMeta({
  layout: 'default'
})

// Buscar funcionários quando a página for montada
onMounted(async () => {
  await buscarFuncionarios()
})
</script>
