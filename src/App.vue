<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 flex font-sans antialiased">
    <!-- Navigation Sidebar (Shown only when user is logged in) -->
    <Sidebar v-if="store.user" />

    <!-- Main Content Area -->
    <div 
      class="flex-1 flex flex-col min-w-0" 
      :class="store.user ? 'md:pl-64' : ''"
    >
      <!-- Top Navbar (Only shown when logged in) -->
      <header 
        v-if="store.user" 
        class="bg-white border-b border-slate-200 h-16 px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs"
      >
        <!-- Left Side: Date and Time -->
        <div class="flex items-center space-x-2.5 text-slate-500 font-semibold text-xs sm:text-sm">
          <Calendar class="w-4 h-4 text-blue-600 shrink-0" />
          <span>{{ currentDateTime }}</span>
        </div>

        <!-- Right Side: Navbar Profile area -->
        <div class="flex items-center space-x-4">
          <!-- Profile Dropdown Trigger (Avatar Left, Text Right) -->
          <div class="relative">
            <div 
              @click="toggleDropdown" 
              class="flex items-center space-x-3 cursor-pointer p-1.5 hover:bg-slate-50 rounded-xl transition-all select-none"
            >
              <!-- Profile Avatar (Rounded square style: rounded-xl) -->
              <div class="w-9 h-9 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0 shadow-xs">
                <img 
                  v-if="store.user.foto" 
                  :src="'http://localhost:3000' + store.user.foto" 
                  :alt="store.user.username"
                  class="w-full h-full object-cover"
                />
                <div v-else class="w-full h-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm uppercase">
                  {{ getInitial(store.user.username) }}
                </div>
              </div>

              <!-- User Info on the Right (Fery Dev / Developer in Blue) -->
              <div class="text-left hidden sm:block">
                <p class="text-sm font-extrabold text-slate-900 leading-tight">{{ store.user.username }}</p>
                <p class="text-xs font-bold text-blue-600 capitalize tracking-wide mt-0.5">{{ store.user.role }}</p>
              </div>
            </div>

            <!-- Dropdown Card Menu (Matches reference image style) -->
            <div 
              v-if="showProfileDropdown"
              @click.stop
              class="absolute top-13.5 left-1 w-44 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-30 transition-all"
            >
              <!-- Caret Triangle Arrow pointing up to the square avatar -->
              <div class="absolute -top-1.5 left-4.5 w-3 h-3 bg-white border-t border-l border-slate-200 transform rotate-45"></div>
              
              <router-link 
                to="/profile" 
                @click="closeDropdown"
                class="block px-4 py-2.5 text-sm text-slate-650 hover:bg-slate-50 font-semibold transition-colors"
              >
                Profil
              </router-link>
              
              <router-link 
                to="/profile" 
                @click="closeDropdown"
                class="block px-4 py-2.5 text-sm text-slate-650 hover:bg-slate-50 font-semibold transition-colors"
              >
                Akun
              </router-link>

              <!-- Divider Line -->
              <div class="border-t border-slate-150 my-1.5"></div>

              <!-- Logout Link in Red with soft red hover background -->
              <button 
                @click="handleLogout"
                class="w-full text-left block px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-semibold transition-colors"
              >
                Keluar
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Router Page Content -->
      <main class="flex-1 p-6 md:p-8">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Toast Notifications -->
    <ToastNotification />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import Sidebar from './components/Sidebar.vue'
import ToastNotification from './components/ToastNotification.vue'
import { useSpkStore } from './stores/spk'
import { Calendar, Bell } from 'lucide-vue-next'

const store = useSpkStore()
const router = useRouter()

// Real-time Date and Time reactive state
const currentDateTime = ref('')
let timerInterval = null

// Profile dropdown state
const showProfileDropdown = ref(false)

const updateDateTime = () => {
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  }
  currentDateTime.value = new Date().toLocaleString('id-ID', options)
}

const toggleDropdown = (e) => {
  e.stopPropagation()
  showProfileDropdown.value = !showProfileDropdown.value
}

const closeDropdown = () => {
  showProfileDropdown.value = false
}

const handleLogout = () => {
  store.logout()
  closeDropdown()
  router.push('/login')
}

const getInitial = (name) => {
  if (!name) return 'U'
  return name.trim()[0]
}

onMounted(() => {
  updateDateTime()
  timerInterval = setInterval(updateDateTime, 1000)
  // Close dropdown on clicking anywhere else on page
  window.addEventListener('click', closeDropdown)
})

onUnmounted(() => {
  if (timerInterval) clearInterval(timerInterval)
  window.removeEventListener('click', closeDropdown)
})
</script>

<style>
/* Smooth fade transitions for page navigations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
