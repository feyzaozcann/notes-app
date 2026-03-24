<script setup>
import { ref } from 'vue'
import { useNoteStore } from '../stores/noteStore'
import { useRouter, useRoute } from 'vue-router'

const store = useNoteStore()
const router = useRouter()
const route = useRoute()

const note = store.getNoteById(Number(route.params.id))

const isEditing = ref(false)
const title = ref(note.title)
const content = ref(note.content)
const category = ref(note.category)
const priority = ref(note.priority)

function saveNote() {
  store.updateNote({
    id: note.id,
    title: title.value,
    content: content.value,
    category: category.value,
    priority: priority.value
  })
  isEditing.value = false
}

function deleteNote() {
  store.deleteNote(note.id)
  router.push('/')
}
</script>

<template>
  <div class="page">
    <div class="detail-card">

      <div v-if="!isEditing">
        <div class="detail-header">
          <h1>{{ title }}</h1>
          <span
            class="badge"
            :class="{
              'badge-high': priority === 'High',
              'badge-medium': priority === 'Medium',
              'badge-low': priority === 'Low'
            }"
          >{{ priority }}</span>
        </div>

        <p class="meta">{{ category }}</p>
        <p class="body-text">{{ content }}</p>

        <div class="actions">
          <button class="btn-secondary" @click="router.push('/')">Back</button>
          <div class="right-actions">
            <button class="btn-secondary" @click="isEditing = true">Edit</button>
            <button class="btn-danger" @click="deleteNote">Delete</button>
          </div>
        </div>
      </div>

      <div v-else>
        <h1 class="edit-title">Edit Note</h1>

        <div class="form-group">
          <label>Title</label>
          <input v-model="title" />
        </div>

        <div class="form-group">
          <label>Content</label>
          <textarea v-model="content"></textarea>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Category</label>
            <select v-model="category">
              <option>Personal</option>
              <option>Work</option>
              <option>Idea</option>
            </select>
          </div>
          <div class="form-group">
            <label>Priority</label>
            <select v-model="priority">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>

        <div class="actions">
          <button class="btn-secondary" @click="isEditing = false">Cancel</button>
          <button class="btn-primary" @click="saveNote">Save</button>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.detail-card {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e3e6ec;
  padding: 32px;
  max-width: 640px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.detail-header h1 {
  font-size: 22px;
  font-weight: 700;
  color: #252d3a;
}

.meta {
  font-size: 13px;
  color: #97a3ae;
  margin-bottom: 20px;
}

.body-text {
  font-size: 15px;
  color: #3d4a5c;
  line-height: 1.7;
  margin-bottom: 32px;
  white-space: pre-wrap;
}

.actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.right-actions {
  display: flex;
  gap: 10px;
}

.edit-title {
  font-size: 20px;
  font-weight: 700;
  color: #252d3a;
  margin-bottom: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 18px;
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
</style>
