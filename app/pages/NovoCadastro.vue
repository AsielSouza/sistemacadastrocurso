<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <FormFuncionario 
        :isnovo="true"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CreateFuncionarioData } from '~/types/funcionario'

// Meta tags para SEO
useHead({
  title: 'Novo Cadastro - Sistema de Cadastro',
  meta: [
    { name: 'description', content: 'Página para novo cadastro no sistema' }
  ]
})

// Página usando layout default
definePageMeta({
  layout: 'default'
})

// Handlers
const handleSubmit = (data: CreateFuncionarioData) => {
  console.log('Dados do funcionário:', data)
  // TODO: Implementar lógica de salvamento
}

const handleCancel = () => {
  // TODO: Implementar navegação de volta ou limpeza do formulário
  console.log('Cancelado')
}
</script>
