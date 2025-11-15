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
          Cargo *
        </label>
        <BaseDropdown
          v-model="formData.cargo"
          :options="cargoOptions"
          placeholder="Selecione um cargo"
          size="lg"
          :error="cargoError"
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
          Email *
        </label>
        <Input
          v-model="formData.email"
          type="email"
          placeholder="Digite o email"
          size="lg"
          required
          :error="emailError"
        />
      </div>

      <!-- Salário -->
      <div>
        <label for="salario" class="block text-sm font-medium text-gray-700 mb-2">
          Salário *
        </label>
        <Input
          v-model="salarioFormatado"
          type="text"
          placeholder="R$ 0,00"
          size="lg"
          required
          :error="salarioError"
          @input="handleSalarioInput"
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
          :disabled="loading"
        >
          {{ loading ? 'Salvando...' : (isnovo ? 'Salvar' : 'Editar') }}
        </Button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import type { CreateFuncionarioData, Funcionario, UpdateFuncionarioData } from '~/types/funcionario'

// Props
const props = defineProps({
  isnovo: {
    type: Boolean,
    default: true
  },
  funcionario: {
    type: Object as PropType<Funcionario>,
    default: null
  }
})

// Emits
const emit = defineEmits(['submit', 'cancel'])

// Composables
const toast = useSimpleToast()
const { criarFuncionario, atualizarFuncionario, loading } = useFuncionarios()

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

// Estado para o salário formatado
const salarioFormatado = ref('')

// Estados de erro para validação
const cargoError = ref('')
const emailError = ref('')
const salarioError = ref('')

// Funções de formatação de moeda
const formatarMoeda = (valor: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(valor)
}

const removerFormatacao = (valorFormatado: string): number => {
  // Remove tudo exceto números
  const apenasNumeros = valorFormatado.replace(/\D/g, '')
  // Converte para número dividindo por 100 (centavos)
  return apenasNumeros ? parseFloat(apenasNumeros) / 100 : 0
}

// Handler para input do salário
const handleSalarioInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const valor = target.value
  
  // Remove formatação e converte para número
  const valorNumerico = removerFormatacao(valor)
  
  // Atualiza o valor numérico no formData
  formData.value.salario = valorNumerico > 0 ? valorNumerico : undefined
  
  // Formata e atualiza o campo visual
  if (valorNumerico > 0) {
    salarioFormatado.value = formatarMoeda(valorNumerico)
  } else {
    salarioFormatado.value = ''
  }
}

// Função para inicializar dados do formulário (para edição)
const initializeFormData = () => {
  if (!props.isnovo && props.funcionario) {
    formData.value = {
      nome: props.funcionario.nome,
      cargo: props.funcionario.cargo || '',
      endereco: props.funcionario.endereco || '',
      email: props.funcionario.email || '',
      salario: props.funcionario.salario || undefined
    }
    
    // Formatar salário se existir
    if (props.funcionario.salario) {
      salarioFormatado.value = formatarMoeda(props.funcionario.salario)
    }
  }
}

// Função para resetar o formulário
const resetForm = () => {
  formData.value = {
    nome: '',
    cargo: '',
    endereco: '',
    email: '',
    salario: undefined
  }
  salarioFormatado.value = ''
}

// Watchers para limpar erros quando o usuário começar a digitar
watch(() => formData.value.cargo, () => {
  if (cargoError.value) cargoError.value = ''
})

watch(() => formData.value.email, () => {
  if (emailError.value) emailError.value = ''
})

watch(() => formData.value.salario, () => {
  if (salarioError.value) salarioError.value = ''
})

// Inicializar dados na montagem do componente
onMounted(() => {
  initializeFormData()
})

// Função para limpar erros
const clearErrors = () => {
  cargoError.value = ''
  emailError.value = ''
  salarioError.value = ''
}

// Função para validar campos obrigatórios
const validateRequiredFields = () => {
  let hasErrors = false
  
  // Limpar erros anteriores
  clearErrors()
  
  // Validar cargo
  if (!formData.value.cargo || formData.value.cargo.trim() === '') {
    cargoError.value = 'Cargo é obrigatório'
    hasErrors = true
  }
  
  // Validar email
  if (!formData.value.email || formData.value.email.trim() === '') {
    emailError.value = 'Email é obrigatório'
    hasErrors = true
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.value.email.trim())) {
      emailError.value = 'Email inválido'
      hasErrors = true
    }
  }
  
  // Validar salário
  if (!formData.value.salario || formData.value.salario <= 0) {
    salarioError.value = 'Salário é obrigatório'
    hasErrors = true
  }
  
  return !hasErrors
}

// Handlers
const handleSubmit = async () => {
  // Validação básica do nome
  if (!formData.value.nome.trim()) {
    toast.error('Nome é obrigatório!')
    return
  }

  // Validar campos obrigatórios
  if (!validateRequiredFields()) {
    toast.error('Por favor, preencha todos os campos obrigatórios corretamente!')
    return
  }

  // Se for novo funcionário, salvar no Supabase
  if (props.isnovo) {
    // Converter salário para número se preenchido
    const submitData = {
      ...formData.value,
      salario: formData.value.salario ? Number(formData.value.salario) : null
    }

    // Salvar no Supabase
    if (!criarFuncionario) {
      toast.error('Erro: Função de criação não disponível')
      return
    }
    
    const result = await criarFuncionario(submitData)
    
    if (result.success) {
      toast.success('Funcionário cadastrado com sucesso!')
      resetForm()
    } else {
      toast.error(result.error || 'Erro ao cadastrar funcionário')
    }
  } else {
    // Para edição, executar a atualização no Supabase
    if (!props.funcionario) {
      toast.error('Erro: Dados do funcionário não encontrados')
      return
    }

    if (!atualizarFuncionario) {
      toast.error('Erro: Função de atualização não disponível')
      return
    }

    // Preparar dados para atualização
    const submitData: UpdateFuncionarioData = {
      nome: formData.value.nome.trim(),
      cargo: formData.value.cargo || undefined,
      endereco: formData.value.endereco || undefined,
      email: formData.value.email ? formData.value.email.trim() : undefined,
      salario: formData.value.salario ? Number(formData.value.salario) : undefined
    }

    // Executar atualização
    const result = await atualizarFuncionario(props.funcionario.id, submitData)
    
    if (result.success) {
      toast.success('Funcionário atualizado com sucesso!')
      emit('submit', result.data)
      
      // Navegação de backup para garantir que sempre funcione
      setTimeout(() => {
        window.location.href = '/'
      }, 1000)
    } else {
      toast.error(result.error || 'Erro ao atualizar funcionário')
    }
  }
}

const handleCancel = () => {
  toast.info('Operação cancelada')
  emit('cancel')
}
</script>
