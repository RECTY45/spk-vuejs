<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Data Alternatif</h1>
        <p class="text-sm text-slate-500 mt-1">Kelola data alternatif yang akan dievaluasi dalam sistem</p>
      </div>
      <button 
        @click="openAddModal" 
        class="inline-flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-xs"
      >
        <Plus class="w-4.5 h-4.5 mr-2" />
        Tambah Alternatif
      </button>
    </div>

    <!-- Stats Summary Card -->
    <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between max-w-sm">
      <div>
        <p class="text-xs font-semibold text-slate-400 uppercase">Jumlah Alternatif</p>
        <h3 class="text-2xl font-bold text-slate-900 mt-1">{{ store.alternatives.length }}</h3>
      </div>
      <div class="p-3 bg-blue-50 text-blue-600 rounded-xl">
        <ListStart class="w-5 h-5" />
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
            placeholder="Cari alternatif..." 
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
              <th class="py-4.5 px-6">Nama Alternatif (Sistem / Aplikasi Bank Sampah)</th>
              <th class="py-4.5 px-6 text-center w-36">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-sm">
            <tr v-if="filteredAlternatives.length === 0" class="hover:bg-slate-50/50">
              <td colspan="4" class="py-12 text-center text-slate-400">
                <div class="flex flex-col items-center justify-center space-y-2">
                  <ListStart class="w-10 h-10 text-slate-300" />
                  <span class="font-medium text-slate-500">Tidak ada alternatif ditemukan</span>
                </div>
              </td>
            </tr>
            <tr 
              v-else 
              v-for="(alt, index) in filteredAlternatives" 
              :key="alt.id" 
              class="hover:bg-slate-50/50 transition-colors"
            >
              <td class="py-4 px-6 text-center font-semibold text-slate-450">{{ index + 1 }}</td>
              <td class="py-4 px-6 font-bold text-blue-600">{{ alt.kode }}</td>
              <td class="py-4 px-6 font-semibold text-slate-900 leading-relaxed">{{ alt.nama }}</td>
              <td class="py-4 px-6 text-center">
                <div class="flex items-center justify-center space-x-2.5">
                  <button 
                    @click="openEditModal(alt)" 
                    class="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="Edit Alternatif"
                  >
                    <Edit3 class="w-4.5 h-4.5" />
                  </button>
                  <button 
                    @click="confirmDelete(alt)" 
                    class="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    title="Hapus Alternatif"
                  >
                    <Trash2 class="w-4.5 h-4.5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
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
            {{ isEdit ? 'Edit Alternatif' : 'Tambah Alternatif Baru' }}
          </h3>
          <button @click="showModal = false" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-150 transition-colors">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <!-- Kode -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kode Alternatif</label>
            <input 
              type="text" 
              v-model="form.kode" 
              placeholder="Contoh: A1" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- Nama -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Alternatif / Judul Sistem</label>
            <textarea 
              v-model="form.nama" 
              placeholder="Contoh: Sistem Informasi Pengelolaan Sampah..." 
              required
              rows="3"
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm leading-relaxed"
            ></textarea>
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
            Apakah Anda yakin ingin menghapus alternatif <span class="font-bold text-slate-800">{{ itemToDelete?.kode }} - {{ itemToDelete?.nama }}</span>? Tindakan ini akan menghapus semua skor penilaian terkait alternatif ini dan tidak dapat dibatalkan.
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
  ListStart 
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
  nama: ''
})

// Filtered Alternatives list based on search
const filteredAlternatives = computed(() => {
  return store.alternatives.filter(item => {
    const q = searchQuery.value.toLowerCase()
    return item.kode.toLowerCase().includes(q) || item.nama.toLowerCase().includes(q)
  })
})

onMounted(async () => {
  await store.fetchAlternatives()
})

const openAddModal = () => {
  isEdit.value = false
  form.value = { id: null, kode: `A${store.alternatives.length + 1}`, nama: '' }
  showModal.value = true
}

const openEditModal = (alt) => {
  isEdit.value = true
  form.value = { ...alt }
  showModal.value = true
}

const confirmDelete = (alt) => {
  itemToDelete.value = alt
  showDeleteModal.value = true
}

const handleSubmit = async () => {
  try {
    if (isEdit.value) {
      await store.updateAlternative(form.value.id, form.value)
      toast.success('Alternatif berhasil diperbarui!')
    } else {
      // Check duplicate code
      const isDuplicate = store.alternatives.some(a => a.kode.toLowerCase() === form.value.kode.toLowerCase())
      if (isDuplicate) {
        toast.error(`Kode alternatif ${form.value.kode} sudah digunakan!`)
        return
      }
      await store.createAlternative(form.value)
      toast.success('Alternatif baru berhasil ditambahkan!')
    }
    showModal.value = false
  } catch (err) {
    toast.error('Gagal menyimpan alternatif: ' + err.message)
  }
}

const handleDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await store.deleteAlternative(itemToDelete.value.id)
    toast.success('Alternatif berhasil dihapus!')
    showDeleteModal.value = false
  } catch (err) {
    toast.error('Gagal menghapus alternatif: ' + err.message)
  }
}
</script>
