<script setup>
import { ref, computed } from 'vue'
import { useNoteStore } from '../stores/noteStore'
import { useRouter } from 'vue-router'

const store = useNoteStore()
const router = useRouter()

const search = ref('')
const selectedCategory = ref('')
const selectedPriority = ref('')

const filteredNotes = computed(() => {
  let result = store.notes

  if (search.value) {
    const keyword = search.value.toLowerCase()
    result = result.filter(note => {
      const inTitle = note.title.toLowerCase().includes(keyword)
      const inContent = note.content.toLowerCase().includes(keyword)
      return inTitle || inContent
    })
  }

  if (selectedCategory.value) {
    result = result.filter(note => note.category === selectedCategory.value)
  }

  if (selectedPriority.value === 'High') {
    const order = { Low: 1, Medium: 2, High: 3 }
    result = [...result].sort((a, b) => order[b.priority] - order[a.priority])
  }

  if (selectedPriority.value === 'Low') {
    const order = { Low: 1, Medium: 2, High: 3 }
    result = [...result].sort((a, b) => order[a.priority] - order[b.priority])
  }

  return result
})
</script>

<template>
  <div class="page">
    <div class="header">
      <h1>Notes</h1>
      <button class="btn-primary" @click="router.push('/add')">+ Add Note</button>
    </div>

    <div class="filters">
      <input v-model="search" placeholder="Search notes..." />
      <select v-model="selectedCategory">
        <option value="">All Categories</option>
        <option>Personal</option>
        <option>Work</option>
        <option>Idea</option>
      </select>
      <select v-model="selectedPriority">
        <option value="">Sort by Priority</option>
        <option value="High">Highest First</option>
        <option value="Low">Lowest First</option>
      </select>
    </div>

    <div class="stats">
      <div class="stat-item">Total <strong>{{ store.totalNotes }}</strong></div>
      <div class="stat-item">Personal <strong>{{ store.personalNotes.length }}</strong></div>
      <div class="stat-item">Work <strong>{{ store.workNotes.length }}</strong></div>
      <div class="stat-item">Idea <strong>{{ store.ideaNotes.length }}</strong></div>
    </div>

    <div class="notes-grid">
      <div
        class="note-card"
        v-for="note in filteredNotes"
        :key="note.id"
        @click="router.push('/notes/' + note.id)"
      >
        <h3>{{ note.title }}</h3>
        <p>{{ note.content }}</p>
        <div class="card-footer">
          <span>{{ note.category }}</span>
          <span
            class="badge"
            :class="{
              'badge-high': note.priority === 'High',
              'badge-medium': note.priority === 'Medium',
              'badge-low': note.priority === 'Low'
            }"
          >{{ note.priority }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.header h1 {
  font-size: 24px;
  font-weight: 700;
  color: #252d3a;
}

.filters {
  display: flex;
  gap: 13px;
  margin-bottom: 22px;
}

.filters input {
  flex: 1;
}

.filters select {
  width: 180px;
}

.stats {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.stat-item {
  background: #fff;
  border: 1px solid #e3e6ec;
  border-radius: 8px;
  padding: 10px 18px;
  font-size: 13px;
  color: #64717f;
  flex: 1;
  text-align: center;
}

.stat-item strong {
  display: block;
  font-size: 20px;
  color: #252d3a;
  margin-top: 2px;
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  font-size: 12px;
  color: #97a3ae;
}
</style>
