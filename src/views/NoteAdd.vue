<script setup>
import { ref } from 'vue'
import { useNoteStore } from '../stores/noteStore'
import { useRouter } from 'vue-router'

const store = useNoteStore()
const router = useRouter()

const title = ref('')
const content = ref('')
const category = ref('')
const priority = ref('')
const error = ref('')

function submitNote() {
  if (title.value === '' || content.value === '') {
    error.value = 'Title and content are required.'
    return
  }
  error.value = ''

  store.addNote({
    id: Date.now(),
    title: title.value,
    content: content.value,
    category: category.value,
    priority: priority.value
  })

  router.push('/')
}
</script>

<template>
  <div class="page">
    <div class="form-card">
      <div class="form-header">
        <h1>Add Note</h1>
      </div>

      <div class="form-group">
        <label>Title</label>
        <input v-model="title" placeholder="Note title" />
      </div>

      <div class="form-group">
        <label>Content</label>
        <textarea v-model="content" placeholder="Write your note..."></textarea>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Category</label>
          <select v-model="category">
            <option value="" disabled>Select category</option>
            <option>Personal</option>
            <option>Work</option>
            <option>Idea</option>
          </select>
        </div>
        <div class="form-group">
          <label>Priority</label>
          <select v-model="priority">
            <option value="" disabled>Select priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="form-actions">
        <button class="btn-secondary" @click="router.push('/')">Cancel</button>
        <button class="btn-primary" @click="submitNote">Add Note</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-card {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e3e6ec;
  padding: 32px;
  max-width: 560px;
  margin: 0 auto;
}

.form-header {
  margin-bottom: 24px;
}

.form-header h1 {
  font-size: 22px;
  font-weight: 700;
  color: #252d3a;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 20px;
}

.form-group label {
  font-size: 13px;
  font-weight: 500;
  color: #3d4a5c;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-group {
  flex: 1;
}

.error {
  color: #e03838;
  font-size: 13px;
  margin-bottom: 12px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}
</style>
