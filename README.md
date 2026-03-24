# Notes App

Vue 3 ile geliştirilmiş, kişisel not yönetim uygulaması. Notlarını ekleyebilir, düzenleyebilir, kategorilere ayırabilir ve öncelik sırasına göre sıralayabilirsin.

---

## Kurulum

```bash
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır.

---

## Sayfalar

| Sayfa | Açıklama |
|---|---|
| `/` | Tüm notları listeler, arama ve filtreleme yapılabilir |
| `/add` | Yeni not ekleme formu |
| `/notes/:id` | Not detayı — düzenleme ve silme |

---

## Özellikler

- Not ekleme, düzenleme ve silme
- Not kartlarında içerik önizlemesi (maksimum 3 satır)
- Kategoriye göre filtreleme: `Personal`, `Work`, `Idea`
- Öncelik seviyesine göre sıralama: `High`, `Medium`, `Low`
- Başlık ve içeriğe göre anlık arama
- İstatistik paneli: toplam not sayısı ve kategori dağılımı
- `localStorage` ile kalıcı veri saklama — sayfa yenilenince veriler kaybolmaz

---

## Teknik Detaylar

**Vue 3 + Composition API**
Tüm bileşenler `<script setup>` sözdizimi ve Composition API ile yazıldı.

**Vue Router**
3 route tanımlı. Buton tıklamalarında `router.push()` ile programmatic navigation kullanıldı.

**Pinia**
`noteStore` içinde:
- **State:** `notes` — localStorage'dan yüklenen not dizisi
- **Actions:** `addNote`, `updateNote`, `deleteNote`, `getNoteById`
- **Getters:** `totalNotes`, `personalNotes`, `workNotes`, `ideaNotes`, `highPriorityNotes`

Bileşenler arası veri paylaşımı tamamen store üzerinden sağlandı.

---

## Kullanılan Teknolojiler

- [Vue 3](https://vuejs.org/)
- [Vue Router](https://router.vuejs.org/)
- [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vitejs.dev/)
