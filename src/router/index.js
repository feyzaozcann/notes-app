import { createRouter, createWebHistory } from 'vue-router'
import NoteList from '../views/NoteList.vue'
import NoteAdd from '../views/NoteAdd.vue'
import NoteDetail from '../views/NoteDetail.vue'


const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: NoteList },
    { path: '/add', component: NoteAdd },
    { path: '/notes/:id', component: NoteDetail }
  ]
})

export default router