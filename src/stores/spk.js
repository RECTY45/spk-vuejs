import { defineStore } from 'pinia'
import axios from 'axios'

const API_BASE = 'http://localhost:3000/api'

export const useSpkStore = defineStore('spk', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('spk_user') || 'null'),
    criteria: [],
    alternatives: [],
    scores: [],
    members: [],
    ranking: [],
    stats: {
      totalCriteria: 0,
      totalAlternatives: 0,
      totalScores: 0,
      topAlternative: 'Belum dihitung'
    },
    calculatedData: null,
    loading: false,
    error: null
  }),

  actions: {
    // ----------------------------------------------------
    // AUTH ACTIONS
    // ----------------------------------------------------
    async login(email, password) {
      this.loading = true
      try {
        const response = await axios.post(`${API_BASE}/login`, { email, password })
        this.user = response.data
        localStorage.setItem('spk_user', JSON.stringify(response.data))
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.user = null
      localStorage.removeItem('spk_user')
    },

    // ----------------------------------------------------
    // CRITERIA ACTIONS
    // ----------------------------------------------------
    async fetchCriteria() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/criteria`)
        this.criteria = response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
      } finally {
        this.loading = false
      }
    },

    async createCriteria(data) {
      this.loading = true
      try {
        const response = await axios.post(`${API_BASE}/criteria`, data)
        this.criteria.push(response.data)
        await this.fetchStats()
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateCriteria(id, data) {
      this.loading = true
      try {
        const response = await axios.put(`${API_BASE}/criteria/${id}`, data)
        const index = this.criteria.findIndex(c => c.id === Number(id) || c.id === id)
        if (index !== -1) {
          this.criteria[index] = response.data
        }
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteCriteria(id) {
      this.loading = true
      try {
        await axios.delete(`${API_BASE}/criteria/${id}`)
        this.criteria = this.criteria.filter(c => c.id !== id)
        await this.fetchStats()
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    // ----------------------------------------------------
    // ALTERNATIVE ACTIONS
    // ----------------------------------------------------
    async fetchAlternatives() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/alternatives`)
        this.alternatives = response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
      } finally {
        this.loading = false
      }
    },

    async createAlternative(data) {
      this.loading = true
      try {
        const response = await axios.post(`${API_BASE}/alternatives`, data)
        this.alternatives.push(response.data)
        await this.fetchStats()
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async updateAlternative(id, data) {
      this.loading = true
      try {
        const response = await axios.put(`${API_BASE}/alternatives/${id}`, data)
        const index = this.alternatives.findIndex(a => a.id === Number(id) || a.id === id)
        if (index !== -1) {
          this.alternatives[index] = response.data
        }
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteAlternative(id) {
      this.loading = true
      try {
        await axios.delete(`${API_BASE}/alternatives/${id}`)
        this.alternatives = this.alternatives.filter(a => a.id !== id)
        await this.fetchStats()
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    // ----------------------------------------------------
    // SCORES ACTIONS
    // ----------------------------------------------------
    async fetchScores() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/scores`)
        this.scores = response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
      } finally {
        this.loading = false
      }
    },

    async saveScores(data) {
      this.loading = true
      try {
        const response = await axios.post(`${API_BASE}/scores`, data)
        await this.fetchScores()
        await this.fetchStats()
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    // ----------------------------------------------------
    // SAW CALCULATION ACTIONS
    // ----------------------------------------------------
    async calculateSaw() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/calculate-saw`)
        this.calculatedData = response.data
        await this.fetchRanking()
        await this.fetchStats()
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async fetchRanking() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/ranking`)
        this.ranking = response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
      } finally {
        this.loading = false
      }
    },

    // ----------------------------------------------------
    // MEMBERS PROFILE ACTIONS
    // ----------------------------------------------------
    async fetchMembers() {
      this.loading = true
      try {
        const response = await axios.get(`${API_BASE}/members`)
        this.members = response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
      } finally {
        this.loading = false
      }
    },

    async saveMember(data) {
      this.loading = true
      try {
        const response = await axios.post(`${API_BASE}/members`, data)
        await this.fetchMembers()
        return response.data
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    async deleteMember(id) {
      this.loading = true
      try {
        await axios.delete(`${API_BASE}/members/${id}`)
        this.members = this.members.filter(m => m.id !== id)
      } catch (err) {
        this.error = err.response?.data?.error || err.message
        throw err
      } finally {
        this.loading = false
      }
    },

    // ----------------------------------------------------
    // GENERAL STATS ACTION
    // ----------------------------------------------------
    async fetchStats() {
      try {
        const response = await axios.get(`${API_BASE}/stats`)
        this.stats = response.data
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
  }
})
