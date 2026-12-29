# 📚 The Last Library

> *An immersive, magical book-discovery platform built around emotional resonance rather than star ratings.*

**The Last Library** is designed to feel like stepping into an enchanted, forgotten library rather than browsing a conventional book catalogue site. Instead of clinical SaaS dashboards and algorithmic feeds, every screen—from the animated wooden door on the landing page to the personalized shelf—reinforces a warm, candlelit, story-driven atmosphere.

---

## ✨ Core Philosophy

- **Warm & Story-First:** Candlelit, calm, and elegant rather than clinical or data-driven.
- **Conversational Onboarding:** A "Reading Portrait" experience instead of a traditional form.
- **Emotional Resonance:** Reader reflections and expectation outcomes replace conventional star ratings.
- **Living Shelf:** A personalized, evolving collection that adapts to the reader's preferences and mood.

---

## 🎨 Visual Identity

| Element | Choice |
| :--- | :--- |
| **Color Palette** | Parchment `#EFE3C8` · Ink `#2C2118` · Forest `#1F3A2E` · Amber `#C98A3B` · Gold `#D4AF6A` |
| **Typography** | Cormorant Garamond, EB Garamond, Lora (serif, classical library feel) |
| **Mood & Atmosphere** | Candlelight, antique wood, dust particles, soft shadows, gentle transitions |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (Pages Router) |
| **UI Library** | React 18 |
| **Language** | JavaScript |
| **Styling** | Tailwind CSS |
| **Database** | SQLite (via `better-sqlite3`) |
| **Backend** | Next.js API Routes |
| **External Data** | Open Library API (book search & metadata) |
| **Version Control** | Git + GitHub |
| **Hosting** | Vercel (Hobby Tier) |

---

## 🧭 User Flow

```text
Landing Page (animated wooden door)
        ↓
Reading Portrait (conversational onboarding)
        ↓
Preferences Saved (localStorage → SQLite)
        ↓
Personalized Shelf (masonry grid)
        ↓
Book Detail Page (/book/[id])
        ↓
Reflections · Fan Art · Related Books · Recommendations
