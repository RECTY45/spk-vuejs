<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Perhitungan Metode SAW</h1>
        <p class="text-sm text-slate-500 mt-1">Langkah demi langkah proses normalisasi, pembobotan, dan perangkingan SAW</p>
      </div>
      <button 
        @click="runCalculation" 
        :disabled="loading"
        class="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-blue-500/10"
      >
        <RefreshCw :class="['w-4.5 h-4.5 mr-2', loading ? 'animate-spin' : '']" />
        Hitung Ulang SAW
      </button>
    </div>

    <!-- Error state -->
    <div v-if="error" class="flex items-start bg-red-50 border border-red-250 p-4 rounded-2xl text-red-800 space-x-3.5">
      <AlertCircle class="w-5.5 h-5.5 text-red-500 shrink-0 mt-0.5" />
      <div>
        <h4 class="font-bold text-sm text-red-900">Gagal Memproses Perhitungan</h4>
        <p class="text-xs text-red-755 mt-1 leading-relaxed">
          {{ error }}. Mohon pastikan data Kriteria, Alternatif, dan Matriks Penilaian telah diisi dengan benar sebelum memulai perhitungan.
        </p>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="bg-white border border-slate-200 rounded-2xl py-24 text-center flex flex-col items-center justify-center space-y-4 shadow-xs">
      <div class="relative w-12 h-12">
        <div class="absolute inset-0 rounded-full border-4 border-blue-100"></div>
        <div class="absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin"></div>
      </div>
      <div>
        <h3 class="font-bold text-slate-800">Menghitung Matriks SAW...</h3>
        <p class="text-xs text-slate-400 mt-1">Mengambil data nilai, memproses pembobotan, dan menyusun peringkat alternatif.</p>
      </div>
    </div>

    <!-- Content (No Data) -->
    <div v-else-if="!data" class="bg-white border border-slate-200 rounded-2xl py-20 text-center shadow-xs">
      <div class="max-w-md mx-auto space-y-3 px-4">
        <Calculator class="w-12 h-12 text-slate-300 mx-auto" />
        <h3 class="font-bold text-slate-900">Perhitungan Belum Dijalankan</h3>
        <p class="text-xs text-slate-500 leading-relaxed">
          Silakan tekan tombol di bawah ini untuk memproses data penilaian dan menghasilkan nilai preferensi menggunakan algoritma Simple Additive Weighting.
        </p>
        <button 
          @click="runCalculation" 
          class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm"
        >
          Mulai Hitung SAW
        </button>
      </div>
    </div>

    <!-- Calculations Container -->
    <div v-else class="space-y-8">
      <!-- Matrix Step Tabs -->
      <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        <!-- Tabs List -->
        <div class="flex border-b border-slate-150 overflow-x-auto bg-slate-50/50">
          <button 
            v-for="tab in tabs" 
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'px-6 py-4.5 font-bold text-sm border-b-2 transition-all whitespace-nowrap outline-none',
              activeTab === tab.id 
                ? 'border-blue-600 text-blue-650 bg-white' 
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50/50'
            ]"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="p-6">
          <!-- 1. TAB: MATRIKS KEPUTUSAN AWAL -->
          <div v-if="activeTab === 'initial'" class="space-y-4">
            <div class="flex items-start bg-slate-50 border border-slate-200 p-4 rounded-xl text-slate-700 space-x-3">
              <Info class="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <h5 class="font-bold text-sm text-slate-850">Langkah 1: Matriks Keputusan Awal (X)</h5>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed">
                  Ini adalah matriks penilaian awal hasil dari input evaluasi alternatif terhadap seluruh kriteria. Baris merepresentasikan alternatif ($A_i$) dan kolom merepresentasikan kriteria ($C_j$).
                </p>
              </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar border border-slate-150 rounded-xl">
              <table class="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr class="bg-slate-50/75 border-b border-slate-150 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th class="py-3 px-4 w-20 text-center border-r border-slate-150">Kode</th>
                    <th class="py-3 px-4 min-w-[200px] border-r border-slate-150">Nama Alternatif</th>
                    <th v-for="c in data.criteria" :key="c.id" class="py-3 px-2 text-center w-16 font-extrabold text-blue-600 border-r border-slate-100">
                      {{ c.kode }}
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="a in data.alternatives" :key="a.id" class="hover:bg-slate-50/30">
                    <td class="py-3 px-4 text-center font-bold text-slate-800 border-r border-slate-150 bg-slate-50/20">{{ a.kode }}</td>
                    <td class="py-3 px-4 font-semibold text-slate-800 border-r border-slate-150 leading-relaxed">{{ a.nama }}</td>
                    <td v-for="c in data.criteria" :key="c.id" class="py-3 px-2 text-center font-bold text-slate-700 border-r border-slate-100">
                      {{ data.matrixX[a.id][c.id] || 0 }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 2. TAB: MATRIKS NORMALISASI -->
          <div v-if="activeTab === 'normalized'" class="space-y-4">
            <div class="flex items-start bg-emerald-50 border border-emerald-150 p-4 rounded-xl text-emerald-800 space-x-3">
              <Info class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h5 class="font-bold text-sm text-emerald-950">Langkah 2: Matriks Ternormalisasi (R)</h5>
                <p class="text-xs text-emerald-700 mt-1 leading-relaxed">
                  Skor awal dinormalisasi ke skala 0 hingga 1 menggunakan rumus:
                  <br />
                  - <strong>Benefit (Keuntungan):</strong> $R_{ij} = X_{ij} / Max(X_j)$
                  <br />
                  - <strong>Cost (Biaya):</strong> $R_{ij} = Min(X_j) / X_{ij}$
                </p>
              </div>
            </div>

            <!-- Min/Max reference bar -->
            <div class="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-2">
              <h5 class="text-xs font-bold text-slate-700 uppercase tracking-wider">Nilai Max / Min Tiap Kriteria:</h5>
              <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                <div 
                  v-for="c in data.criteria" 
                  :key="c.id"
                  class="bg-white p-2.5 rounded-lg border border-slate-200 text-center"
                >
                  <p class="text-[10px] font-bold text-slate-400">{{ c.kode }} ({{ c.atribut }})</p>
                  <p class="text-sm font-extrabold text-blue-600 mt-0.5">
                    {{ c.atribut === 'benefit' ? 'Max: ' + data.minMax[c.id].max : 'Min: ' + data.minMax[c.id].min }}
                  </p>
                </div>
              </div>
            </div>

            <div class="overflow-x-auto custom-scrollbar border border-slate-150 rounded-xl">
              <table class="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr class="bg-slate-50/75 border-b border-slate-150 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th class="py-3 px-4 w-20 text-center border-r border-slate-150">Kode</th>
                    <th class="py-3 px-4 min-w-[200px] border-r border-slate-150">Nama Alternatif</th>
                    <th v-for="c in data.criteria" :key="c.id" class="py-3 px-2 text-center w-16 font-extrabold text-emerald-600 border-r border-slate-100">
                      {{ c.kode }}
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="a in data.alternatives" :key="a.id" class="hover:bg-slate-50/30">
                    <td class="py-3 px-4 text-center font-bold text-slate-800 border-r border-slate-150 bg-slate-50/20">{{ a.kode }}</td>
                    <td class="py-3 px-4 font-semibold text-slate-800 border-r border-slate-150 leading-relaxed">{{ a.nama }}</td>
                    <td v-for="c in data.criteria" :key="c.id" class="py-3 px-2 text-center font-extrabold text-emerald-700 border-r border-slate-100">
                      {{ data.matrixR[a.id][c.id] }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 3. TAB: BOBOT KRITERIA -->
          <div v-if="activeTab === 'weights'" class="space-y-4">
            <div class="flex items-start bg-blue-50 border border-blue-150 p-4 rounded-xl text-blue-800 space-x-3">
              <Info class="w-5 h-5 text-blue-650 shrink-0 mt-0.5" />
              <div>
                <h5 class="font-bold text-sm text-blue-950">Langkah 3: Vektor Bobot Kriteria (W)</h5>
                <p class="text-xs text-blue-700 mt-1 leading-relaxed">
                  Bobot kriteria menentukan tingkat kepentingan dari setiap aspek yang diuji. Bobot ($W_j$) inilah yang akan dikalikan dengan nilai ternormalisasi ($R_{ij}$) untuk menghasilkan preferensi keputusan.
                </p>
              </div>
            </div>

            <div class="overflow-x-auto border border-slate-150 rounded-xl">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50/75 border-b border-slate-150 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th class="py-3 px-6 w-24">Kode</th>
                    <th class="py-3 px-6">Nama Kriteria</th>
                    <th class="py-3 px-6 text-center w-32">Atribut</th>
                    <th class="py-3 px-6 text-center w-36">Bobot Prioritas</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="c in data.criteria" :key="c.id" class="hover:bg-slate-50/30">
                    <td class="py-3.5 px-6 font-bold text-blue-600">{{ c.kode }}</td>
                    <td class="py-3.5 px-6 font-semibold text-slate-800">{{ c.nama }}</td>
                    <td class="py-3.5 px-6 text-center">
                      <span 
                        :class="[
                          'px-2.5 py-0.5 text-xs font-bold rounded-lg uppercase tracking-wider',
                          c.atribut === 'benefit' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                        ]"
                      >
                        {{ c.atribut }}
                      </span>
                    </td>
                    <td class="py-3.5 px-6 text-center font-bold text-slate-900 bg-blue-50/20">{{ c.bobot }}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- 4. TAB: PERHITUNGAN PREFERENSI -->
          <div v-if="activeTab === 'preference'" class="space-y-4">
            <div class="flex items-start bg-indigo-50 border border-indigo-150 p-4 rounded-xl text-indigo-800 space-x-3">
              <Info class="w-5 h-5 text-indigo-650 shrink-0 mt-0.5" />
              <div>
                <h5 class="font-bold text-sm text-indigo-950">Langkah 4: Perhitungan Nilai Preferensi (V)</h5>
                <p class="text-xs text-indigo-700 mt-1 leading-relaxed">
                  Kalikan setiap nilai ternormalisasi dengan bobot kriteria terkait, lalu jumlahkan seluruh hasilnya:
                  <br />
                  <strong>$V_i = \sum_{j} (W_j \times R_{ij})$</strong>
                  <br />
                  Alternatif dengan nilai preferensi $V_i$ terbesar adalah alternatif terbaik.
                </p>
              </div>
            </div>

            <div class="overflow-x-auto border border-slate-150 rounded-xl">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-slate-50/75 border-b border-slate-150 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th class="py-3.5 px-6 w-20 text-center">Rank</th>
                    <th class="py-3.5 px-6 w-24">Kode</th>
                    <th class="py-3.5 px-6 min-w-[280px]">Alternatif</th>
                    <th class="py-3.5 px-6 text-center w-56">Rumus Perhitungan SAW</th>
                    <th class="py-3.5 px-6 text-center w-36 bg-blue-50/30">Nilai SAW (V)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-sm">
                  <tr v-for="p in data.preferences" :key="p.alternative_id" class="hover:bg-slate-50/30">
                    <td class="py-4 px-6 text-center">
                      <span 
                        :class="[
                          'w-6 h-6 flex items-center justify-center font-extrabold rounded-full mx-auto text-xs',
                          p.ranking === 1 ? 'bg-amber-100 text-amber-800 border border-amber-250 shadow-xs' :
                          p.ranking === 2 ? 'bg-slate-100 text-slate-800 border border-slate-200' :
                          p.ranking === 3 ? 'bg-orange-100 text-orange-850 border border-orange-200' :
                          'bg-slate-50 text-slate-500'
                        ]"
                      >
                        {{ p.ranking }}
                      </span>
                    </td>
                    <td class="py-4 px-6 font-bold text-blue-600">{{ p.alternative_kode }}</td>
                    <td class="py-4 px-6 font-semibold text-slate-900 leading-relaxed">{{ p.alternative_nama }}</td>
                    <td class="py-4 px-6 text-xs text-slate-500 font-mono tracking-tighter leading-normal max-w-xs truncate" :title="getFormulaString(p.details)">
                      {{ getFormulaString(p.details) }}
                    </td>
                    <td class="py-4 px-6 text-center font-extrabold text-blue-600 text-base bg-blue-50/20">{{ p.nilai_saw }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { useToast } from '../composables/useToast'
import { Calculator, RefreshCw, Info, AlertCircle } from 'lucide-vue-next'

const store = useSpkStore()
const toast = useToast()

const loading = ref(false)
const error = ref(null)
const data = ref(null)

const activeTab = ref('initial')

const tabs = [
  { id: 'initial', label: '1. Matriks Awal (X)' },
  { id: 'normalized', label: '2. Matriks Normalisasi (R)' },
  { id: 'weights', label: '3. Bobot Kriteria (W)' },
  { id: 'preference', label: '4. Perhitungan Preferensi & Ranking' }
]

onMounted(async () => {
  // Run calculation immediately on load if alternatives exist
  await runCalculation(false) // silent load
})

const runCalculation = async (showToastNotify = true) => {
  loading.value = true
  error.value = null
  try {
    const res = await store.calculateSaw()
    data.value = res
    if (showToastNotify) {
      toast.success('Perhitungan metode SAW berhasil diupdate!')
    }
  } catch (err) {
    error.value = err.response?.data?.error || err.message
    if (showToastNotify) {
      toast.error('Perhitungan SAW gagal diproses: ' + error.value)
    }
  } finally {
    loading.value = false
  }
}

// Format detailed calculation string for display
const getFormulaString = (details) => {
  // Renders string like: (10 * 0.8) + (8 * 1) + ...
  return details.map(d => `(${d.bobot} × ${d.r_ij})`).join(' + ')
}
</script>

<script>
// Prevent Katex rendering issues
</script>
