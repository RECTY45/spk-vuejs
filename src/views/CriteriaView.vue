<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Kriteria Penilaian</h1>
        <p class="text-sm text-slate-500 mt-1">Kelola kriteria, bobot kepentingan, dan atribut benefit/cost</p>
      </div>
      <button 
        @click="openAddModal" 
        class="inline-flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-xs"
      >
        <Plus class="w-4.5 h-4.5 mr-2" />
        Tambah Kriteria
      </button>
    </div>

    <!-- Stats summary -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase">Jumlah Kriteria</p>
          <h3 class="text-2xl font-bold text-slate-900 mt-1">{{ store.criteria.length }}</h3>
        </div>
        <div class="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <ClipboardList class="w-5 h-5" />
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase">Total Bobot Akumulasi</p>
          <h3 :class="['text-2xl font-bold mt-1', totalWeight !== 100 ? 'text-amber-600' : 'text-emerald-600']">
            {{ totalWeight }}%
          </h3>
        </div>
        <div :class="['p-3 rounded-xl', totalWeight !== 100 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600']">
          <Percent class="w-5 h-5" />
        </div>
      </div>
      <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between sm:col-span-2 md:col-span-1">
        <div>
          <p class="text-xs font-semibold text-slate-400 uppercase">Status Validasi</p>
          <h3 class="text-sm font-bold text-slate-900 mt-1.5 flex items-center">
            <span 
              :class="['w-2 h-2 rounded-full mr-2', totalWeight === 100 ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse']"
            ></span>
            {{ totalWeight === 100 ? 'Bobot Ideal (100%)' : 'Bobot tidak 100%' }}
          </h3>
        </div>
        <div class="p-3 bg-slate-50 text-slate-500 rounded-xl">
          <ShieldAlert class="w-5 h-5" />
        </div>
      </div>
    </div>

    <!-- Alert warning if weight is not 100% -->
    <div v-if="totalWeight !== 100" class="flex items-start bg-amber-50 border border-amber-250 p-4 rounded-2xl text-amber-800 space-x-3.5">
      <AlertTriangle class="w-5.5 h-5.5 text-amber-600 shrink-0 mt-0.5" />
      <div>
        <h4 class="font-bold text-sm text-amber-900">Perhatian: Total bobot kriteria saat ini adalah {{ totalWeight }}%</h4>
        <p class="text-xs text-amber-700 mt-1 leading-relaxed">
          Metode SAW akan bekerja paling akurat apabila akumulasi seluruh bobot kriteria berjumlah tepat 100%. Mohon sesuaikan bobot kriteria Anda jika diperlukan.
        </p>
      </div>
    </div>

    <!-- Table Container -->
    <div class="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
      <!-- Search & Filters -->
      <div class="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-50/50">
        <div class="relative w-full sm:max-w-xs">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="Cari kriteria..." 
            class="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-150 bg-slate-50/75 text-xs font-bold uppercase tracking-wider text-slate-500">
              <th class="py-4.5 px-6 w-16 text-center">No</th>
              <th class="py-4.5 px-6 w-24">Kode</th>
              <th class="py-4.5 px-6">Nama Kriteria</th>
              <th class="py-4.5 px-6 text-center w-32">Bobot (%)</th>
              <th class="py-4.5 px-6 text-center w-32">Atribut</th>
              <th class="py-4.5 px-6 text-center w-36">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm">
            <tr v-if="filteredCriteria.length === 0" class="hover:bg-slate-50/50">
              <td colspan="6" class="py-12 text-center text-slate-400">
                <div class="flex flex-col items-center justify-center space-y-2">
                  <ClipboardList class="w-10 h-10 text-slate-300" />
                  <span class="font-medium text-slate-500">Tidak ada kriteria ditemukan</span>
                </div>
              </td>
            </tr>
            <tr 
              v-else 
              v-for="(crit, index) in filteredCriteria" 
              :key="crit.id" 
              class="hover:bg-slate-50/50 transition-colors"
            >
              <td class="py-4 px-6 text-center font-semibold text-slate-450">{{ index + 1 }}</td>
              <td class="py-4 px-6 font-bold text-blue-600">{{ crit.kode }}</td>
              <td class="py-4 px-6 font-semibold text-slate-900">{{ crit.nama }}</td>
              <td class="py-4 px-6 text-center font-bold text-slate-800">{{ crit.bobot }}%</td>
              <td class="py-4 px-6 text-center">
                <span 
                  :class="[
                    'px-2.5 py-1 text-xs font-bold rounded-lg uppercase tracking-wider',
                    crit.atribut === 'benefit' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                  ]"
                >
                  {{ crit.atribut }}
                </span>
              </td>
              <td class="py-4 px-6 text-center">
                <div class="flex items-center justify-center space-x-2.5">
                  <button 
                    @click="openEditModal(crit)" 
                    class="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Edit Kriteria"
                  >
                    <Edit3 class="w-4.5 h-4.5" />
                  </button>
                  <button 
                    @click="confirmDelete(crit)" 
                    class="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="Hapus Kriteria"
                  >
                    <Trash2 class="w-4.5 h-4.5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
          <tfoot v-if="filteredCriteria.length > 0" class="bg-slate-50/50 font-bold border-t border-slate-200">
            <tr>
              <td colspan="3" class="py-4 px-6 text-right text-slate-650">Total Bobot:</td>
              <td class="py-4 px-6 text-center text-slate-950 text-base" :class="totalWeight !== 100 ? 'text-amber-600' : 'text-emerald-600'">
                {{ totalWeight }}%
              </td>
              <td colspan="2"></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>

    <!-- Modal Form (Add / Edit) -->
    <div 
      v-if="showModal" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
    >
      <div class="bg-white border border-slate-200 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden transition-all transform scale-100">
        <div class="px-6 py-4.5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h3 class="font-bold text-slate-900 text-lg">
            {{ isEdit ? 'Edit Kriteria' : 'Tambah Kriteria Baru' }}
          </h3>
          <button @click="showModal = false" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-150 transition-colors">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <!-- Kode -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kode Kriteria</label>
            <input 
              type="text" 
              v-model="form.kode" 
              placeholder="Contoh: C1" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- Nama -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Kriteria</label>
            <input 
              type="text" 
              v-model="form.nama" 
              placeholder="Contoh: Kualitas Layanan" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- Bobot -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Bobot (%)</label>
            <input 
              type="number" 
              v-model.number="form.bobot" 
              placeholder="Contoh: 15" 
              required
              min="0"
              max="100"
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- Atribut -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Atribut</label>
            <select 
              v-model="form.atribut" 
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm bg-white"
            >
              <option value="benefit">Benefit</option>
              <option value="cost">Cost</option>
            </select>
            <p class="text-[10px] text-slate-400 mt-1 leading-relaxed">
              * Benefit: Semakin tinggi nilai semakin baik. Cost: Semakin rendah nilai semakin baik.
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="pt-4 flex items-center justify-end space-x-3">
            <button 
              type="button" 
              @click="showModal = false" 
              class="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-all"
            >
              Batal
            </button>
            <button 
              type="submit"
              class="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-xs"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Confirm Delete Modal -->
    <div 
      v-if="showDeleteModal" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs"
    >
      <div class="bg-white border border-slate-200 rounded-2xl max-w-sm w-full shadow-2xl p-6 text-center space-y-4">
        <div class="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
          <Trash2 class="w-6 h-6" />
        </div>
        <div>
          <h3 class="font-bold text-slate-950 text-lg">Konfirmasi Hapus</h3>
          <p class="text-sm text-slate-550 mt-1.5 leading-relaxed">
            Apakah Anda yakin ingin menghapus kriteria <span class="font-bold text-slate-800">{{ itemToDelete?.kode }} - {{ itemToDelete?.nama }}</span>? Tindakan ini tidak dapat dibatalkan.
          </p>
        </div>
        <div class="flex items-center justify-center space-x-3 pt-2">
          <button 
            @click="showDeleteModal = false" 
            class="px-4.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm rounded-xl transition-all"
          >
            Batal
          </button>
          <button 
            @click="handleDelete" 
            class="px-4.5 py-2 bg-red-650 hover:bg-red-750 active:bg-red-800 text-white font-semibold text-sm rounded-xl transition-all"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { useToast } from '../composables/useToast'
import { 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  X, 
  ClipboardList, 
  Percent, 
  ShieldAlert, 
  AlertTriangle 
} from 'lucide-vue-next'

const store = useSpkStore()
const toast = useToast()

const searchQuery = ref('')
const showModal = ref(false)
const isEdit = ref(false)
const showDeleteModal = ref(false)
const itemToDelete = ref(null)

const form = ref({
  id: null,
  kode: '',
  nama: '',
  bobot: 0,
  atribut: 'benefit'
})

// Calculate total weight
const totalWeight = computed(() => {
  return store.criteria.reduce((sum, item) => sum + (Number(item.bobot) || 0), 0)
})

// Filtered Criteria list based on search
const filteredCriteria = computed(() => {
  return store.criteria.filter(item => {
    const q = searchQuery.value.toLowerCase()
    return item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
  })
})

onMounted(async () => {
  await store.fetchCriteria()
})

const openAddModal = () => {
  isEdit.value = false
  form.value = { id: null, kode: `C${store.criteria.length + 1}`, nama: '', bobot: 0, atribut: 'benefit' }
  showModal.value = true
}

const openEditModal = (crit) => {
  isEdit.value = true
  form.value = { ...crit }
  showModal.value = true
}

const confirmDelete = (crit) => {
  itemToDelete.value = crit
  showDeleteModal.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value) {
      await store.updateCriteria(form.value.id, form.value)
      toast.success('Kriteria berhasil diperbarui!')
    } else {
      // Check duplicate code
      const isDuplicate = store.criteria.some(c => c.kode.toLowerCase() === form.value.kode.toLowerCase())
      if (isDuplicate) {
        toast.error(`Kode kriteria ${form.value.kode} sudah digunakan!`)
        return
      }
      await store.createCriteria(form.value)
      toast.success('Kriteria baru berhasil ditambahkan!')
    }
    showModal.value = false
  } catch (err) {
    toast.error('Gagal menyimpan kriteria: ' + err.message)
  }
}

const handleDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await store.deleteCriteria(itemToDelete.value.id)
    toast.success('Kriteria berhasil dihapus!')
    showDeleteModal.value = false
  } catch (err) {
    toast.error('Gagal menghapus kriteria: ' + err.message)
  }
}
</script>
