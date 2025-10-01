<template>
  <div class="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
    <h2 class="text-2xl font-bold text-gray-800 mb-6">
      {{ isnovo ? 'Novo Funcionário' : 'Editar Funcionário' }}
    </h2>
    
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Nome -->
      <div>
        <label for="nome" class="block text-sm font-medium text-gray-700 mb-2">
          Nome *
        </label>
        <Input
          v-model="formData.nome"
          type="text"
          placeholder="Digite o nome completo"
          required
          size="lg"
        />
      </div>

      <!-- Cargo -->
      <div>
        <label for="cargo" class="block text-sm font-medium text-gray-700 mb-2">
          Cargo
        </label>
        <BaseDropdown
          v-model="formData.cargo"
          :options="cargoOptions"
          placeholder="Selecione um cargo"
          size="lg"
        />
      </div>

      <!-- Endereço -->
      <div>
        <label for="endereco" class="block text-sm font-medium text-gray-700 mb-2">
          Endereço
        </label>
        <Input
          v-model="formData.endereco"
          type="text"
          placeholder="Digite o endereço completo"
          size="lg"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <Input
          v-model="formData.email"
          type="email"
          placeholder="Digite o email"
          size="lg"
        />
      </div>

      <!-- Salário -->
      <div>
        <label for="salario" class="block text-sm font-medium text-gray-700 mb-2">
          Salário
        </label>
        <Input
          v-model="formData.salario"
          type="number"
          placeholder="Digite o salário"
          size="lg"
        />
      </div>

      <!-- Botões -->
      <div class="flex justify-end space-x-4 pt-6">
        <Button
          type="button"
          variant="secondary"
          @click="handleCancel"
        >
          Cancelar
        </Button>
        
        <Button
          type="submit"
          variant="primary"
        >
          {{ isnovo ? 'Salvar' : 'Editar' }}
        </Button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { CreateFuncionarioData } from '~/types/funcionario'

// Props
const props = defineProps({
  isnovo: {
    type: Boolean,
    default: true
  }
})

// Emits
const emit = defineEmits(['submit', 'cancel'])

// Opções de cargo
const cargoOptions = [
  { value: 'Analista de PCP', label: 'Analista de PCP' },
  { value: 'Engenheiro Agrônomo', label: 'Engenheiro Agrônomo' },
  { value: 'Operadora de Máquinas', label: 'Operadora de Máquinas' },
  { value: 'Supervisor de Produção', label: 'Supervisor de Produção' },
  { value: 'Técnica em Telemetria', label: 'Técnica em Telemetria' },
  { value: 'Mecânico Agrícola', label: 'Mecânico Agrícola' },
  { value: 'Analista Financeira', label: 'Analista Financeira' },
  { value: 'Gerente Operacional', label: 'Gerente Operacional' },
  { value: 'Assistente Administrativa', label: 'Assistente Administrativa' },
  { value: 'Piloto Agrícola', label: 'Piloto Agrícola' },
  { value: 'Engenheira de Segurança', label: 'Engenheira de Segurança' },
  { value: 'Operador de Colheitadeira', label: 'Operador de Colheitadeira' },
  { value: 'Coordenadora de Logística', label: 'Coordenadora de Logística' },
  { value: 'Planejador Agrícola', label: 'Planejador Agrícola' },
  { value: 'Gestor de Insumos', label: 'Gestor de Insumos' },
  { value: 'Técnico em Irrigação', label: 'Técnico em Irrigação' },
  { value: 'Coordenador de Manutenção', label: 'Coordenador de Manutenção' },
  { value: 'Analista de Custos e Orçamentos', label: 'Analista de Custos e Orçamentos' },
  { value: 'Auxiliar de Campo', label: 'Auxiliar de Campo' },
  { value: 'Encarregado de Armazém', label: 'Encarregado de Armazém' },
  { value: 'Supervisor de Plantio', label: 'Supervisor de Plantio' },
  { value: 'Técnico em Nutrição de Solo', label: 'Técnico em Nutrição de Solo' },
  { value: 'Especialista em Sustentabilidade e ESG', label: 'Especialista em Sustentabilidade e ESG' }
]

// Form data
const formData = ref<CreateFuncionarioData>({
  nome: '',
  cargo: '',
  endereco: '',
  email: '',
  salario: undefined
})

// Handlers
const handleSubmit = () => {
  // Validação básica
  if (!formData.value.nome.trim()) {
    alert('Nome é obrigatório!')
    return
  }

  // Converter salário para número se preenchido
  const submitData = {
    ...formData.value,
    salario: formData.value.salario ? Number(formData.value.salario) : undefined
  }

  emit('submit', submitData)
}

const handleCancel = () => {
  emit('cancel')
}
</script>
