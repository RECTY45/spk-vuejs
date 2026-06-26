<template>
  <div class="space-y-8">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div>
        <h1 class="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Dashboard</h1>
        <p class="text-sm text-slate-500 font-medium mt-1">Selamat Datang di Sistem Pendukung Keputusan SPK-SAW</p>
      </div>
    </div>

    <!-- Hero Card -->
    <div class="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 shadow-xs relative overflow-hidden">
      <!-- Background highlights -->
      <div class="absolute -right-16 -top-16 w-64 h-64 bg-blue-50/70 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute right-32 -bottom-20 w-80 h-80 bg-indigo-50/50 rounded-full blur-3xl pointer-events-none"></div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        <div class="lg:col-span-7 space-y-5">
          <span class="px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold uppercase tracking-wider">
            Metode Simple Additive Weighting
          </span>
          <h2 class="text-xl md:text-2xl font-black text-slate-900 tracking-tight leading-relaxed">
            Sistem Penunjangan Keputusan <span class="text-blue-600">Pencarian Bank Sampah dan Layanan Penjemputan Sampah Berbasis Mobile</span> di Kota Makassar dengan Fitur Reward dan Bonus Driver Dengan Menggunakan Metode SAW
          </h2>
          <p class="text-sm text-slate-500 leading-relaxed max-w-xl mt-3">
            Aplikasi ini dirancang untuk menganalisis, menilai, dan menentukan peringkat alternatif terbaik dalam layanan bank sampah digital, efisiensi monitoring, penjemputan sampah, serta optimalisasi reward nasabah dan driver berdasarkan kriteria penilaian terbobot menggunakan metode Simple Additive Weighting (SAW).
          </p>
          <div class="pt-2 flex flex-wrap gap-4">
            <router-link 
              to="/kriteria" 
              class="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center"
            >
              Mulai Sekarang
              <ArrowRight class="w-4 h-4 ml-2" />
            </router-link>
            <router-link 
              to="/profile" 
              class="px-6 py-3 bg-slate-100 hover:bg-slate-200 active:bg-slate-350 text-slate-700 font-semibold text-sm rounded-xl transition-all flex items-center"
            >
              Lihat Anggota Kelompok
            </router-link>
          </div>
        </div>
        <div class="lg:col-span-5 flex justify-center">
          <!-- Illustration using custom styled markup -->
          <div class="w-full max-w-[320px] bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-xs relative">
            <div class="flex items-center justify-between pb-3 border-b border-slate-200">
              <span class="text-xs font-bold text-slate-700">Analisis Perhitungan</span>
              <div class="flex space-x-1.5">
                <span class="w-2.5 h-2.5 bg-red-400 rounded-full"></span>
                <span class="w-2.5 h-2.5 bg-yellow-400 rounded-full"></span>
                <span class="w-2.5 h-2.5 bg-green-400 rounded-full"></span>
              </div>
            </div>
            <div class="mt-4 space-y-3">
              <div class="flex items-center space-x-3 bg-white p-3 border border-slate-200 rounded-xl">
                <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <ClipboardList class="w-4 h-4" />
                </div>
                <div class="flex-1">
                  <div class="h-2 w-20 bg-slate-200 rounded-sm"></div>
                  <div class="h-1.5 w-12 bg-slate-100 rounded-sm mt-1.5"></div>
                </div>
                <span class="text-xs font-bold text-blue-600">Kriteria</span>
              </div>
              <div class="flex items-center space-x-3 bg-white p-3 border border-slate-200 rounded-xl">
                <div class="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <ListStart class="w-4 h-4" />
                </div>
                <div class="flex-1">
                  <div class="h-2 w-24 bg-slate-200 rounded-sm"></div>
                  <div class="h-1.5 w-8 bg-slate-100 rounded-sm mt-1.5"></div>
                </div>
                <span class="text-xs font-bold text-purple-600">Alternatif</span>
              </div>
              <div class="flex items-center space-x-3 bg-white p-3 border border-slate-200 rounded-xl">
                <div class="p-2 bg-green-50 text-green-600 rounded-lg">
                  <Trophy class="w-4 h-4" />
                </div>
                <div class="flex-1">
                  <div class="h-2 w-16 bg-slate-200 rounded-sm"></div>
                  <div class="h-1.5 w-14 bg-slate-100 rounded-sm mt-1.5"></div>
                </div>
                <span class="text-xs font-bold text-green-600">Peringkat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Cards Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Total Alternatif -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center space-x-4">
        <div class="p-4 bg-blue-50 text-blue-600 rounded-xl">
          <ListStart class="w-6 h-6" />
        </div>
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Alternatif</p>
          <h3 class="text-2xl font-bold text-slate-900 mt-0.5">{{ store.stats.totalAlternatives }}</h3>
        </div>
      </div>

      <!-- Total Kriteria -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center space-x-4">
        <div class="p-4 bg-amber-50 text-amber-600 rounded-xl">
          <ClipboardList class="w-6 h-6" />
        </div>
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Kriteria</p>
          <h3 class="text-2xl font-bold text-slate-900 mt-0.5">{{ store.stats.totalCriteria }}</h3>
        </div>
      </div>

      <!-- Total Penilaian -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center space-x-4">
        <div class="p-4 bg-emerald-50 text-emerald-600 rounded-xl">
          <TableProperties class="w-6 h-6" />
        </div>
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Penilaian</p>
          <h3 class="text-2xl font-bold text-slate-900 mt-0.5">{{ store.stats.totalScores }}</h3>
        </div>
      </div>

      <!-- Peringkat Teratas -->
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center space-x-4">
        <div class="p-4 bg-purple-50 text-purple-600 rounded-xl">
          <Trophy class="w-6 h-6" />
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ranking Teratas</p>
          <h3 class="text-sm font-bold text-slate-900 mt-1 truncate" :title="store.stats.topAlternative">
            {{ store.stats.topAlternative }}
          </h3>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <router-link to="/kriteria" class="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 group">
        <h4 class="font-bold text-slate-900 group-hover:text-blue-600 flex items-center transition-colors">
          Kelola Kriteria
          <ChevronRight class="w-4 h-4 ml-1.5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
        </h4>
        <p class="text-xs text-slate-550 mt-1.5 leading-relaxed">
          Atur kriteria penilaian, tentukan bobot prioritas dan kategori atribut (benefit atau cost).
        </p>
      </router-link>
      <router-link to="/penilaian" class="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 group">
        <h4 class="font-bold text-slate-900 group-hover:text-blue-600 flex items-center transition-colors">
          Input Matriks Penilaian
          <ChevronRight class="w-4 h-4 ml-1.5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
        </h4>
        <p class="text-xs text-slate-550 mt-1.5 leading-relaxed">
          Isi nilai untuk setiap alternatif pada masing-masing kriteria menggunakan antarmuka spreadsheet yang mudah digunakan.
        </p>
      </router-link>
      <router-link to="/perhitungan" class="bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 group">
        <h4 class="font-bold text-slate-900 group-hover:text-blue-600 flex items-center transition-colors">
          Jalankan Perhitungan SAW
          <ChevronRight class="w-4 h-4 ml-1.5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
        </h4>
        <p class="text-xs text-slate-550 mt-1.5 leading-relaxed">
          Proses normalisasi, pembobotan, dan perangkingan secara otomatis untuk mendapatkan keputusan terbaik.
        </p>
      </router-link>
    </div>

    <!-- Simple Footer -->
    <footer class="text-center text-xs text-slate-400 pt-8 border-t border-slate-250">
      &copy; 2026 SPK - Sistem Pendukung Keputusan. All rights reserved.
    </footer>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { 
  ArrowRight, 
  ClipboardList, 
  ListStart, 
  TableProperties, 
  Trophy, 
  ChevronRight 
} from 'lucide-vue-next'

const store = useSpkStore()

onMounted(async () => {
  await store.fetchStats()
})
</script>
