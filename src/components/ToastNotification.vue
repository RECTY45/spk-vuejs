<template>
  <div class="fixed top-0 right-0 w-full z-[9999] pointer-events-none flex flex-col items-end pt-6 px-6 gap-3">
    <transition-group 
      name="toast" 
      tag="div" 
      class="flex flex-col gap-3 w-full max-w-sm items-end"
    >
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="pointer-events-auto flex items-center gap-3.5 w-full px-4 py-3.5 rounded-xl border bg-white shadow-lg transition-all duration-300"
        :class="{
          'border-green-150 shadow-green-100/30 text-slate-800': toast.type === 'success',
          'border-red-150 shadow-red-100/30 text-slate-800': toast.type === 'error',
          'border-blue-150 shadow-blue-100/30 text-slate-800': toast.type === 'info'
        }"
      >
        <!-- Icons -->
        <div class="shrink-0 flex items-center justify-center">
          <CheckCircle v-if="toast.type === 'success'" class="w-5 h-5 text-green-500" />
          <AlertTriangle v-if="toast.type === 'error'" class="w-5 h-5 text-red-500" />
          <Info v-if="toast.type === 'info'" class="w-5 h-5 text-blue-500" />
        </div>
        
        <!-- Message -->
        <div class="flex-1 text-sm font-semibold text-slate-800 leading-snug">
          {{ toast.message }}
        </div>
        
        <!-- Close Button -->
        <button 
          @click="removeToast(toast.id)"
          class="shrink-0 w-6 h-6 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all duration-200"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { useToast } from '../composables/useToast'
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-vue-next'

const { toasts, removeToast } = useToast()
</script>

<style scoped>
/* Slide down from top/right and fade */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px) scale(0.95);
}
</style>
