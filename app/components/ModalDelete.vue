<template>
  <!-- Modal Overlay -->
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    @click="handleOverlayClick"
  >
    <!-- Backdrop -->
    <div class="fixed inset-0 bg-black bg-opacity-50 transition-opacity"></div>
    
    <!-- Modal Container -->
    <div class="flex min-h-full items-center justify-center p-4">
      <div
        class="relative transform overflow-hidden rounded-lg bg-white shadow-xl transition-all w-full max-w-md"
        @click.stop
      >
        <!-- Modal Header -->
        <div class="bg-red-50 px-6 py-4 border-b border-red-200">
          <div class="flex items-center space-x-3">
            <div class="flex-shrink-0">
              <svg class="h-6 w-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-red-800">
                Confirmar Exclusão
              </h3>
              <p class="text-sm text-red-600 mt-1">
                Esta ação não pode ser desfeita
              </p>
            </div>
          </div>
        </div>

        <!-- Modal Body -->
        <div class="px-6 py-4">
          <div class="text-sm text-gray-700">
            <p class="mb-3">
              Tem certeza que deseja excluir o funcionário
              <span class="font-semibold text-gray-900">{{ funcionarioNome }}</span>?
            </p>
            <p class="text-gray-600">
              Todos os dados relacionados a este funcionário serão permanentemente removidos do sistema.
            </p>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="bg-gray-50 px-6 py-4 flex justify-end space-x-3">
          <Button
            variant="ghost"
            size="sm"
            @click="handleCancel"
            :disabled="loading"
          >
            Cancelar
          </Button>
          <Button
            variant="danger"
            size="sm"
            @click="handleConfirm"
            :loading="loading"
            :disabled="loading"
          >
            <svg class="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Excluir
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Button from '~/components/Button.vue'

// Props
const props = defineProps<{
  isOpen: boolean
  funcionarioNome: string
  loading?: boolean
}>()

// Emits
const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

// Computed
const loading = computed(() => props.loading || false)

// Handlers
const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}

const handleOverlayClick = (event: Event) => {
  if (event.target === event.currentTarget) {
    handleCancel()
  }
}
</script>
