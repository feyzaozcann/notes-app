import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useNoteStore = defineStore('notes', () => {
  const notes = ref(JSON.parse(localStorage.getItem('notes') || '[]'))

  function save() {
    localStorage.setItem('notes', JSON.stringify(notes.value))
  }

  function addNote(note) {
    notes.value.push(note)
    save()
  }

  function updateNote(updatedNote) {
    const index = notes.value.findIndex(note => note.id === updatedNote.id)
    notes.value[index] = updatedNote
    save()
  }

  function deleteNote(id) {
    notes.value = notes.value.filter(note => note.id !== id)
    save()
  }

  function getNoteById(id) {
    return notes.value.find(note => note.id === id)
  }

  const totalNotes = computed(() => notes.value.length)

  const personalNotes = computed(() => notes.value.filter(n => n.category === 'Personal'))
  const workNotes = computed(() => notes.value.filter(n => n.category === 'Work'))
  const ideaNotes = computed(() => notes.value.filter(n => n.category === 'Idea'))

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    getNoteById,
    totalNotes,
    personalNotes,
    workNotes,
    ideaNotes
  }
})
