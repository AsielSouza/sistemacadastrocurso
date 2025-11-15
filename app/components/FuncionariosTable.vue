<template>
  <div class="w-full">
    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center py-12">
      <div class="flex items-center space-x-3">
        <svg
          class="animate-spin h-8 w-8 text-orange-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <span class="text-gray-600 font-medium">Carregando funcionários...</span>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="bg-red-50 border border-red-200 rounded-lg p-6">
      <div class="flex items-center space-x-3">
        <svg class="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <div>
          <h3 class="text-red-800 font-semibold">Erro ao carregar funcionários</h3>
          <p class="text-red-700 text-sm mt-1">{{ error }}</p>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="funcionarios.length === 0" class="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
      <svg class="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      <h3 class="text-gray-900 font-semibold text-lg mb-2">Nenhum funcionário encontrado</h3>
      <p class="text-gray-600">Não há funcionários cadastrados no sistema.</p>
    </div>

    <!-- Table with Data -->
    <div v-else class="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200">
      <!-- Table Header -->
      <div class="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-white">Lista de Funcionários</h2>
            <p class="text-orange-100 text-sm mt-1">{{ funcionarios.length }} funcionário{{ funcionarios.length !== 1 ? 's' : '' }} encontrado{{ funcionarios.length !== 1 ? 's' : '' }}</p>
          </div>
          <ButtonADDUser @click="handleNovoCadastro" />
        </div>
      </div>

      <!-- Table Content -->
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <!-- Table Head -->
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Nome
              </th>
              <th
                scope="col"
                class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Cargo
              </th>
              <th
                scope="col"
                class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                E-mail
              </th>
              <th
                scope="col"
                class="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
              >
                Ações
              </th>
            </tr>
          </thead>

          <!-- Table Body -->
          <tbody class="bg-white divide-y divide-gray-200">
            <tr
              v-for="funcionario in funcionarios"
              :key="funcionario.id"
              class="hover:bg-gray-50 transition-colors duration-200"
            >
              <!-- Nome -->
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="flex-shrink-0 h-10 w-10">
                    <div class="h-10 w-10 rounded-full bg-gradient-to-r from-orange-400 to-orange-500 flex items-center justify-center">
                      <span class="text-sm font-semibold text-white">
                        {{ getInitials(funcionario.nome) }}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-semibold text-gray-900">
                      {{ funcionario.nome }}
                    </div>
                  </div>
                </div>
              </td>

              <!-- Cargo -->
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  v-if="funcionario.cargo"
                  class="inline-flex px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800"
                >
                  {{ funcionario.cargo }}
                </span>
                <span v-else class="text-gray-400 text-sm italic">Não informado</span>
              </td>

              <!-- E-mail -->
              <td class="px-6 py-4 whitespace-nowrap">
                <div v-if="funcionario.email" class="text-sm text-gray-900">
                  <a
                    :href="`mailto:${funcionario.email}`"
                    class="text-orange-600 hover:text-orange-800 hover:underline transition-colors duration-200"
                  >
                    {{ funcionario.email }}
                  </a>
                </div>
                <span v-else class="text-gray-400 text-sm italic">Não informado</span>
              </td>

              <!-- Ações -->
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <div class="flex items-center space-x-2">
                  <Button
                    variant="primary"
                    size="sm"
                    @click="handleEdit(funcionario.id)"
                  >
                    <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Editar
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    @click="handleDelete(funcionario.id, funcionario.nome)"
                  >
                    <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Deletar
                  </Button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal de Confirmação de Exclusão -->
    <ModalDelete
      :is-open="showDeleteModal"
      :funcionario-nome="funcionarioToDelete?.nome || ''"
      :loading="deleting"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Funcionario } from '~/types/funcionario'
import Button from '~/components/Button.vue'
import ButtonADDUser from '~/components/ButtonADDUser.vue'
import ModalDelete from '~/components/ModalDelete.vue'

// Props
const props = defineProps<{
  funcionarios: Funcionario[]
  loading: boolean
  error: string | null
}>()

// Emits
const emit = defineEmits<{
  delete: [id: number]
}>()

// Estado do modal de exclusão
const showDeleteModal = ref(false)
const funcionarioToDelete = ref<Funcionario | null>(null)
const deleting = ref(false)

// Função para obter iniciais do nome
const getInitials = (nome: string): string => {
  if (!nome) return '?'
  
  const words = nome.trim().split(' ').filter(word => word.length > 0)
  if (words.length === 0) return '?'
  if (words.length === 1) {
    return words[0]?.charAt(0).toUpperCase() || '?'
  }
  
  return ((words[0]?.charAt(0) || '') + (words[words.length - 1]?.charAt(0) || '')).toUpperCase() || '?'
}

// Função para navegar para a página de edição
const handleEdit = (funcionarioId: number) => {
  navigateTo(`/editar-funcionario/${funcionarioId}`)
}

// Função para abrir modal de exclusão
const handleDelete = (funcionarioId: number, funcionarioNome: string) => {
  funcionarioToDelete.value = { id: funcionarioId, nome: funcionarioNome } as Funcionario
  showDeleteModal.value = true
}

// Função para confirmar exclusão
const confirmDelete = async () => {
  if (!funcionarioToDelete.value) return
  
  try {
    deleting.value = true
    emit('delete', funcionarioToDelete.value.id)
    showDeleteModal.value = false
    funcionarioToDelete.value = null
  } catch (error) {
    console.error('Erro ao deletar funcionário:', error)
  } finally {
    deleting.value = false
  }
}

// Função para cancelar exclusão
const cancelDelete = () => {
  showDeleteModal.value = false
  funcionarioToDelete.value = null
}

// Função para navegar para a página de novo cadastro
const handleNovoCadastro = () => {
  navigateTo('/NovoCadastro')
}
</script>
