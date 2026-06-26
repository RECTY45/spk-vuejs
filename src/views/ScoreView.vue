<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Matriks Penilaian</h1>
        <p class="text-sm text-slate-500 mt-1">Isi skor evaluasi untuk setiap alternatif terhadap kriteria (skala 1 - 100)</p>
      </div>
      <div class="flex space-x-3">
        <button 
          @click="resetMatrix" 
          class="px-4.5 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-all"
        >
          Reset Input
        </button>
        <button 
          @click="saveAllScores" 
          :disabled="isSaving"
          class="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-400 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-blue-500/10"
        >
          <Save class="w-4.5 h-4.5 mr-2" />
          {{ isSaving ? 'Menyimpan...' : 'Simpan Penilaian' }}
        </button>
      </div>
    </div>

    <!-- Alert details -->
    <div class="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-blue-900 flex items-start space-x-3.5">
      <Info class="w-5.5 h-5.5 text-blue-600 shrink-0 mt-0.5" />
      <div>
        <h4 class="font-bold text-sm text-blue-950">Petunjuk Pengisian Matriks</h4>
        <p class="text-xs text-blue-750 mt-1 leading-relaxed">
          Ubah nilai skor langsung pada kotak input spreadsheet di bawah. Seluruh perubahan disimpan sekaligus ketika Anda menekan tombol <strong>Simpan Penilaian</strong>. Nilai yang diperbolehkan berkisar antara <strong>1 hingga 100</strong>.
        </p>
      </div>
    </div>

    <!-- Spreadsheet Matrix Card -->
    <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
      <!-- Loading indicator -->
      <div v-if="loading" class="py-20 text-center flex flex-col items-center justify-center space-y-4">
        <div class="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="text-slate-500 text-sm font-semibold">Memuat matriks keputusan...</p>
      </div>

      <!-- No criteria or alternatives warning -->
      <div v-else-if="store.criteria.length === 0 || store.alternatives.length === 0" class="py-20 text-center">
        <div class="flex flex-col items-center justify-center space-y-3 max-w-sm mx-auto">
          <AlertCircle class="w-12 h-12 text-slate-350" />
          <h3 class="font-bold text-slate-900">Data Tidak Lengkap</h3>
          <p class="text-xs text-slate-500 leading-relaxed">
            Anda harus menambahkan kriteria dan alternatif terlebih dahulu untuk mulai mengisi matriks penilaian.
          </p>
          <div class="pt-2 flex space-x-3">
            <router-link to="/kriteria" class="px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold hover:bg-blue-100 transition-colors">
              Atur Kriteria
            </router-link>
            <router-link to="/alternatif" class="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
              Atur Alternatif
            </router-link>
          </div>
        </div>
      </div>

      <!-- Table Matrix -->
      <div v-else class="overflow-x-auto custom-scrollbar">
        <table class="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr class="border-b border-slate-150 bg-slate-50/75 text-xs font-bold text-slate-500 uppercase tracking-wider">
              <th class="py-4.5 px-5 w-24 text-center sticky left-0 bg-slate-50 border-r border-slate-150 z-10">Kode</th>
              <th class="py-4.5 px-5 min-w-[280px] sticky left-24 bg-slate-50 border-r border-slate-150 z-10">Alternatif</th>
              <th 
                v-for="crit in store.criteria" 
                :key="crit.id" 
                class="py-4.5 px-3 text-center w-24 border-r border-slate-100 group"
                :title="crit.nama + ' (' + crit.atribut + ')'"
              >
                <div class="flex flex-col items-center">
                  <span class="font-extrabold text-blue-600 tracking-tight">{{ crit.kode }}</span>
                  <span class="text-[10px] text-slate-400 capitalize mt-0.5 group-hover:text-slate-600 transition-colors">
                    {{ crit.atribut }}
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-150">
            <tr 
              v-for="alt in store.alternatives" 
              :key="alt.id" 
              class="hover:bg-slate-50/20 group transition-colors"
            >
              <!-- Alternative Code (sticky) -->
              <td class="py-3 px-5 text-center font-extrabold text-slate-800 sticky left-0 bg-white border-r border-slate-150 group-hover:bg-slate-50/50 transition-colors z-10">
                {{ alt.kode }}
              </td>
              <!-- Alternative Name (sticky) -->
              <td class="py-3 px-5 font-semibold text-slate-900 border-r border-slate-150 sticky left-24 bg-white group-hover:bg-slate-50/50 transition-colors z-10 line-clamp-2 leading-relaxed" style="display: table-cell;">
                {{ alt.nama }}
              </td>
              <!-- Criteria Score input fields -->
              <td 
                v-for="crit in store.criteria" 
                :key="crit.id"
                class="py-2.5 px-2 text-center border-r border-slate-100"
              >
                <input 
                  type="number"
                  v-model.number="localScores[alt.id][crit.id]"
                  min="1"
                  max="100"
                  required
                  :class="[
                    'w-16 px-2 py-1.5 text-center border rounded-lg text-sm font-bold transition-all focus:outline-none focus:ring-1 focus:ring-blue-500',
                    isInvalidCell(alt.id, crit.id) 
                      ? 'border-red-500 bg-red-50/70 text-red-700' 
                      : 'border-slate-200 bg-white hover:border-slate-350 focus:border-blue-500 text-slate-800'
                  ]"
                  @input="validateCell(alt.id, crit.id)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Error Summary if any cell is invalid -->
    <div v-if="hasValidationErrors" class="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-800 px-4 py-3.5 rounded-2xl text-xs font-bold">
      <AlertTriangle class="w-5 h-5 text-red-500 shrink-0" />
      <span>Ada input nilai yang tidak valid (kurang dari 1 atau lebih dari 100). Harap koreksi cell berwarna merah.</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { useToast } from '../composables/useToast'
import { Save, Info, AlertCircle, AlertTriangle } from 'lucide-vue-next'

const store = useSpkStore()
const toast = useToast()

const loading = ref(true)
const isSaving = ref(false)

// Local multidimensional reactive store for matrix values: { altId: { critId: value } }
const localScores = reactive({})
// Validation errors tracker: { "altId_critId": true/false }
const cellErrors = reactive({})

const hasValidationErrors = computed(() => {
  return Object.values(cellErrors).some(err => err === true)
})

onMounted(async () => {
  loading.value = true
  await store.fetchCriteria()
  await store.fetchAlternatives()
  await store.fetchScores()
  
  initializeLocalScores()
  loading.value = false
})

const initializeLocalScores = () => {
  // Clear local structures
  for (const prop in localScores) delete localScores[prop]
  for (const prop in cellErrors) delete cellErrors[prop]

  // Initialize arrays
  store.alternatives.forEach(alt => {
    localScores[alt.id] = {}
    store.criteria.forEach(crit => {
      // Find database score
      const dbScore = store.scores.find(s => s.alternative_id === alt.id && s.criteria_id === crit.id)
      localScores[alt.id][crit.id] = dbScore !== undefined ? dbScore.nilai : 80 // Default to 80 if blank
    })
  });
}

const isInvalidCell = (altId, critId) => {
  return cellErrors[`${altId}_${critId}`] === true
}

const validateCell = (altId, critId) => {
  const val = localScores[altId][critId]
  const key = `${altId}_${critId}`
  
  if (val === undefined || val === '' || isNaN(val) || val < 1 || val > 100) {
    cellErrors[key] = true
  } else {
    cellErrors[key] = false
  }
}

const resetMatrix = () => {
  initializeLocalScores()
  toast.info('Nilai matriks dikembalikan ke data penyimpanan terakhir.')
}

const saveAllScores = async () => {
  // Trigger validation on all cells
  let isValid = true
  store.alternatives.forEach(alt => {
    store.criteria.forEach(crit => {
      validateCell(alt.id, crit.id)
      if (isInvalidCell(alt.id, crit.id)) {
        isValid = false
      }
    })
  })

  if (!isValid) {
    toast.error('Gagal menyimpan. Ada nilai matriks yang tidak memenuhi syarat (skala 1-100).')
    return
  }

  isSaving.value = true
  try {
    // Format into flat list of objects
    const scoresList = []
    store.alternatives.forEach(alt => {
      store.criteria.forEach(crit => {
        scoresList.push({
          alternative_id: alt.id,
          criteria_id: crit.id,
          nilai: Number(localScores[alt.id][crit.id])
        })
      })
    })

    await store.saveScores(scoresList)
    toast.success('Semua penilaian matriks berhasil disimpan!')
  } catch (err) {
    toast.error('Gagal menyimpan penilaian: ' + err.message)
  } finally {
    isSaving.value = false
  }
}
</script>

<style scoped>
/* Sticky scrolling custom positions */
.sticky-left-0 {
  position: sticky;
  left: 0;
}
.sticky-left-24 {
  position: sticky;
  left: 6rem;
}
</style>
