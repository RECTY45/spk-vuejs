<template>
  <div>
    <!-- Mobile Header/Navbar -->
    <header class="md:hidden flex items-center justify-between bg-white border-b border-gray-200 px-6 py-4 fixed top-0 w-full z-40">
      <div class="flex items-center space-x-3">
        <img src="/logo-spk.png" alt="SPK Logo" class="w-8 h-8 object-contain" />
        <span class="font-bold text-xl text-gray-900 tracking-tight">SPK SAW</span>
      </div>
      <button @click="isOpen = !isOpen" class="text-gray-500 hover:text-gray-700 focus:outline-none p-1.5 hover:bg-gray-100 rounded-lg">
        <Menu v-if="!isOpen" class="w-6 h-6" />
        <X v-else class="w-6 h-6" />
      </button>
    </header>

    <!-- Overlay for Mobile Sidebar -->
    <div 
      v-if="isOpen" 
      @click="isOpen = false" 
      class="fixed inset-0 z-30 bg-gray-900 bg-opacity-40 backdrop-blur-xs md:hidden"
    ></div>

    <!-- Sidebar Wrapper -->
    <aside 
      :class="[
        'fixed top-0 bottom-0 left-0 z-30 flex flex-col w-64 px-5 py-6 bg-white border-r border-gray-200 transition-transform duration-300 md:translate-x-0 md:fixed md:top-0 md:bottom-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      ]"
    >
      <!-- Logo Section -->
      <div class="flex justify-center px-2 mb-10 mt-12 md:mt-0">
        <img src="/logo-spk.png" alt="SPK Logo" class="w-full h-auto max-h-20 object-contain px-2" />
      </div>

      <!-- Navigation links -->
      <nav class="flex-1 space-y-1.5">
        <template v-for="item in menuItems" :key="item.name">
          <!-- Normal Link -->
          <router-link 
            v-if="!item.action"
            :to="item.path"
            @click="isOpen = false"
            v-slot="{ isActive }"
          >
            <div 
              :class="[
                'flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-semibold text-sm',
                isActive 
                  ? 'bg-blue-50 text-blue-600 shadow-sm shadow-blue-100/50' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              ]"
            >
              <component 
                :is="item.icon" 
                :class="['w-5 h-5 mr-3.5 transition-colors', isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600']"
              />
              <span>{{ item.label }}</span>
            </div>
          </router-link>

          <!-- Logout / Custom Action Button -->
          <button
            v-else
            @click="handleAction(item.action)"
            class="w-full flex items-center px-4 py-3 rounded-xl transition-all duration-200 font-semibold text-sm text-gray-600 hover:bg-red-50 hover:text-red-650"
          >
            <component 
              :is="item.icon" 
              class="w-5 h-5 mr-3.5 text-gray-400 group-hover:text-red-500 transition-colors"
            />
            <span>{{ item.label }}</span>
          </button>
        </template>
      </nav>

      <!-- Sidebar Footer -->
      <div class="mt-auto px-2 pt-4 border-t border-gray-100">
        <div class="p-3.5 bg-slate-50 rounded-xl">
          <h4 class="text-xs font-bold text-gray-800">SPK Metode SAW</h4>
          <p class="text-[10px] text-gray-500 mt-0.5">Tugas Besar Kelompok 4</p>
        </div>
      </div>
    </aside>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useSpkStore } from '../stores/spk'
import { 
  Home, 
  ClipboardList, 
  ListStart, 
  TableProperties, 
  Calculator, 
  Trophy, 
  Users,
  LogOut,
  Menu,
  X 
} from 'lucide-vue-next'

const isOpen = ref(false)
const store = useSpkStore()
const router = useRouter()

const handleAction = (actionName) => {
  if (actionName === 'logout') {
    store.logout()
    router.push('/login')
  }
  isOpen.value = false
}

const menuItems = [
  { name: 'Dashboard', path: '/', label: 'Dashboard', icon: Home },
  { name: 'Criteria', path: '/kriteria', label: 'Kriteria', icon: ClipboardList },
  { name: 'Alternative', path: '/alternatif', label: 'Alternatif', icon: ListStart },
  { name: 'Score', path: '/penilaian', label: 'Penilaian', icon: TableProperties },
  { name: 'Calculation', path: '/perhitungan', label: 'Perhitungan SAW', icon: Calculator },
  { name: 'Ranking', path: '/ranking', label: 'Ranking', icon: Trophy },
  { name: 'Profile', path: '/profile', label: 'Profile', icon: Users },
  { name: 'Logout', path: '/login', label: 'Logout', icon: LogOut, action: 'logout' }
]
</script>

<style scoped>
/* Scoped styles */
</style>
