<template>
  <div class="h-screen w-screen bg-slate-50 flex items-center justify-center overflow-hidden relative">
    <!-- Background Glassmorphism Blur Circles to give depth under the card blur -->
    <div class="absolute top-1/4 left-1/4 w-80 h-80 bg-blue-300/30 rounded-full blur-3xl pointer-events-none transform -translate-x-1/2 -translate-y-1/2"></div>
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-200/40 rounded-full blur-3xl pointer-events-none transform translate-x-1/2 translate-y-1/2"></div>
    <div class="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-200/35 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Main Glass Card -->
    <div class="w-full max-w-md bg-white/70 backdrop-blur-lg border border-white/50 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10 flex flex-col items-center">
      
      <!-- Logo adjusted to fit nicely -->
      <img 
        src="/logo-spk.png" 
        alt="SPK Logo" 
        class="w-48 h-auto object-contain mb-6.5"
      />

      <!-- App Name & Subtitle -->
      <div class="text-center mb-8 w-full">
        <h1 class="text-2xl font-black text-slate-900 tracking-tight uppercase flex items-center justify-center space-x-2">
          <span class="text-blue-600">SPK</span>
          <span>SAW</span>
        </h1>
        <p class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1.5">
          Sistem Pendukung Keputusan Metode SAW
        </p>
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin" class="w-full space-y-5">
        <!-- Email Input -->
        <div>
          <label class="block text-[10px] font-bold text-slate-450 uppercase tracking-widest mb-2">Email</label>
          <input 
            type="email" 
            v-model="email" 
            placeholder="example@gmail.com" 
            required
            class="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-sm font-semibold transition-all placeholder-slate-350 text-slate-900"
          />
        </div>

        <!-- Password Input -->
        <div>
          <label class="block text-[10px] font-bold text-slate-450 uppercase tracking-widest mb-2">Password</label>
          <input 
            type="password" 
            v-model="password" 
            placeholder="••••••••" 
            required
            class="w-full px-4 py-3 bg-white/60 backdrop-blur-xs border border-slate-200/80 focus:bg-white/90 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 rounded-xl text-sm font-semibold transition-all placeholder-slate-350 text-slate-900"
          />
        </div>

        <!-- Login Button -->
        <button 
          type="submit" 
          :disabled="isSubmitting"
          class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-blue-500/25 uppercase tracking-wider flex items-center justify-center"
        >
          <span v-if="isSubmitting" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
          MASUK
        </button>
      </form>
    </div>

    <!-- Error Validation Modal Dialog (Glassmorphism Modal) -->
    <div 
      v-if="showErrorModal" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs"
    >
      <div class="bg-white/90 backdrop-blur-lg border border-white/60 rounded-2xl max-w-sm w-full shadow-2xl p-6 text-center space-y-4 transition-all transform scale-100">
        <div class="w-12 h-12 bg-red-50/60 border border-red-100 rounded-full flex items-center justify-center mx-auto text-red-500">
          <AlertCircle class="w-6 h-6" />
        </div>
        <div>
          <h3 class="font-bold text-slate-950 text-base">Gagal Masuk</h3>
          <p class="text-xs text-slate-500 mt-2 leading-relaxed">
            {{ errorMessage }}
          </p>
        </div>
        <div class="pt-2">
          <button 
            @click="showErrorModal = false" 
            class="w-full py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSpkStore } from '../stores/spk'
import { AlertCircle } from 'lucide-vue-next'

const store = useSpkStore()
const router = useRouter()

const email = ref('')
const password = ref('')
const isSubmitting = ref(false)

const showErrorModal = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  isSubmitting.value = true
  try {
    await store.login(email.value, password.value)
    router.push('/')
  } catch (err) {
    errorMessage.value = err.response?.data?.error || err.message || 'Email atau password salah!'
    showErrorModal.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Scoped styles */
</style>
