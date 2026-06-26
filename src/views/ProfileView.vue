<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold text-slate-900 tracking-tight">Profil Anggota Kelompok</h1>
        <p class="text-sm text-slate-500 mt-1">Daftar mahasiswa pengembang aplikasi Sistem Pendukung Keputusan (SPK-SAW)</p>
      </div>
      <button 
        @click="openAddModal" 
        class="inline-flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm rounded-xl transition-all shadow-xs"
      >
        <UserPlus class="w-4.5 h-4.5 mr-2" />
        Tambah Anggota
      </button>
    </div>

    <!-- Alert details -->
    <div class="flex items-center space-x-3.5 bg-blue-50 border border-blue-200 p-4 rounded-2xl text-blue-900">
      <Users class="w-5.5 h-5.5 text-blue-600 shrink-0" />
      <div>
        <span class="text-xs font-bold text-blue-950">Kelompok 4 - Kelas SI - 602</span>
        <p class="text-[10px] text-blue-700 mt-0.5">Dosen Pengampu: Tugas Besar Proyek SPK Rekomendasi Bank Sampah Digital</p>
      </div>
    </div>

    <!-- Members Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div 
        v-for="member in store.members" 
        :key="member.id" 
        class="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col items-center text-center relative hover:shadow-md transition-shadow duration-200 group"
      >
        <!-- Action Buttons overlay -->
        <div class="absolute top-3 right-3 flex space-x-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            @click="openEditModal(member)"
            class="p-1.5 bg-slate-100 hover:bg-blue-50 text-slate-500 hover:text-blue-600 rounded-lg transition-colors"
            title="Edit Profil"
          >
            <Edit3 class="w-3.5 h-3.5" />
          </button>
          <button 
            @click="confirmDelete(member)"
            class="p-1.5 bg-slate-100 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-lg transition-colors"
            title="Hapus Anggota"
          >
            <Trash2 class="w-3.5 h-3.5" />
          </button>
        </div>

        <!-- Photo -->
        <div class="w-24 h-24 rounded-full overflow-hidden border-2 border-slate-100 shadow-sm flex items-center justify-center bg-slate-50 shrink-0">
          <img 
            v-if="member.foto" 
            :src="'http://localhost:3000' + member.foto" 
            :alt="member.nama"
            class="w-full h-full object-cover"
          />
          <!-- Placeholder avatar if no image uploaded -->
          <div v-else class="w-full h-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white flex items-center justify-center text-2xl font-black font-sans uppercase">
            {{ getInitials(member.nama) }}
          </div>
        </div>

        <!-- Details -->
        <div class="mt-4 space-y-1 w-full">
          <h3 class="font-bold text-slate-900 leading-snug line-clamp-1" :title="member.nama">{{ member.nama }}</h3>
          <p class="text-xs text-slate-450 font-semibold font-mono">{{ member.nim }}</p>
        </div>

        <!-- Badges -->
        <div class="mt-4 flex flex-wrap justify-center gap-1.5 pt-4 border-t border-slate-100 w-full">
          <span class="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            {{ member.kelas }}
          </span>
          <span class="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold uppercase tracking-wider">
            {{ member.kelompok }}
          </span>
        </div>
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
            {{ isEdit ? 'Edit Profil Anggota' : 'Tambah Anggota Kelompok' }}
          </h3>
          <button @click="showModal = false" class="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-150 transition-colors">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
          <!-- Photo Upload -->
          <div class="flex items-center space-x-4 pb-2 border-b border-slate-50">
            <div class="w-16 h-16 rounded-full overflow-hidden border border-slate-250 bg-slate-50 flex items-center justify-center shrink-0">
              <img v-if="form.foto" :src="'http://localhost:3000' + form.foto" class="w-full h-full object-cover" />
              <User v-else class="w-8 h-8 text-slate-400" />
            </div>
            <div class="flex-1 space-y-1">
              <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider">Foto Profil</label>
              <input 
                type="file" 
                ref="fileInput"
                @change="handlePhotoUpload" 
                accept="image/*"
                class="hidden"
              />
              <button 
                type="button" 
                @click="$refs.fileInput.click()"
                :disabled="isUploading"
                class="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-lg transition-colors border border-slate-250 flex items-center"
              >
                <Upload class="w-3.5 h-3.5 mr-1.5" />
                {{ isUploading ? 'Mengunggah...' : 'Pilih Foto' }}
              </button>
            </div>
          </div>

          <!-- Nama -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Nama Lengkap</label>
            <input 
              type="text" 
              v-model="form.nama" 
              placeholder="Contoh: Fery Fadul Rahman" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- NIM -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">NIM</label>
            <input 
              type="text" 
              v-model="form.nim" 
              placeholder="Contoh: 2312345678" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm font-mono"
            />
          </div>

          <!-- Kelas -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kelas</label>
            <input 
              type="text" 
              v-model="form.kelas" 
              placeholder="Contoh: SI - 602" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
          </div>

          <!-- Kelompok -->
          <div>
            <label class="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Kelompok</label>
            <input 
              type="text" 
              v-model="form.kelompok" 
              placeholder="Contoh: Kelompok 4" 
              required
              class="w-full px-3.5 py-2 border border-slate-200 focus:outline-none focus:border-blue-500 rounded-xl text-sm"
            />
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
          <h3 class="font-bold text-slate-950 text-lg">Hapus Anggota</h3>
          <p class="text-sm text-slate-550 mt-1.5 leading-relaxed">
            Apakah Anda yakin ingin menghapus <span class="font-bold text-slate-800">{{ itemToDelete?.nama }}</span> dari kelompok? Tindakan ini tidak dapat diurungkan.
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
import { ref, onMounted } from 'vue'
import { useSpkStore } from '../stores/spk'
import { useToast } from '../composables/useToast'
import axios from 'axios'
import { 
  Users, 
  UserPlus, 
  Edit3, 
  Trash2, 
  X, 
  User, 
  Upload 
} from 'lucide-vue-next'

const store = useSpkStore()
const toast = useToast()

const showModal = ref(false)
const isEdit = ref(false)
const isUploading = ref(false)
const showDeleteModal = ref(false)
const itemToDelete = ref(null)

const form = ref({
  id: null,
  nama: '',
  nim: '',
  kelas: 'SI - 602',
  kelompok: 'Kelompok 4',
  foto: null
})

onMounted(async () => {
  await store.fetchMembers()
})

const getInitials = (name) => {
  if (!name) return '?'
  const parts = name.split(' ')
  if (parts.length >= 2) {
    return parts[0][0] + parts[1][0]
  }
  return parts[0][0]
}

const openAddModal = () => {
  isEdit.value = false
  form.value = { id: null, nama: '', nim: '', kelas: 'SI-602', kelompok: 'Kelompok 4', foto: null }
  showModal.value = true
}

const openEditModal = (member) => {
  isEdit.value = true
  form.value = { ...member }
  showModal.value = true
}

const confirmDelete = (member) => {
  itemToDelete.value = member
  showDeleteModal.value = true
}

const handlePhotoUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return
  
  isUploading.value = true
  const formData = new FormData()
  formData.append('image', file)

  try {
    const res = await axios.post('http://localhost:3000/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    form.value.foto = res.data.url
    toast.success('Foto berhasil diunggah!')
  } catch (err) {
    toast.error('Gagal mengunggah foto: ' + (err.response?.data?.error || err.message))
  } finally {
    isUploading.value = false
  }
}

const handleSubmit = async () => {
  try {
    await store.saveMember(form.value)
    toast.success('Profil anggota berhasil disimpan!')
    showModal.value = false
  } catch (err) {
    toast.error('Gagal menyimpan anggota: ' + err.message)
  }
}

const handleDelete = async () => {
  if (!itemToDelete.value) return
  try {
    await store.deleteMember(itemToDelete.value.id)
    toast.success('Anggota berhasil dihapus dari kelompok.')
    showDeleteModal.value = false
  } catch (err) {
    toast.error('Gagal menghapus anggota: ' + err.message)
  }
}
</script>
