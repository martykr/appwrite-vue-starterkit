# 🚀 Appwrite + Vue.js StarterKit

A lightweight, scalable, and type-safe StarterKit for building modern web applications with **Vue 3**, **Appwrite**, and **Tailwind**. Designed with a clean separation of concerns.

## 🛠 Tech Stack

* **Framework:** [Vue.js 3](https://vuejs.org/) (Composition API)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **State Management:** [Pinia](https://pinia.vuejs.org/) (Reactive "Session" management)
* **Routing:** [Vue Router](https://router.vuejs.org/) (with Navigation Guards)
* **Backend-as-a-Service:** [Appwrite](https://appwrite.io/) (Auth, Database, Permissions)
* **UI Components:** [Tailwind CSS](https://tailwindcss.com/)

## Features 
* 🔐 **Authentication Ready**
  - Email/Password Authentication
  - Email confirmation
  - Protected Routes & Navigation Guards
  - Persistent Sessions with Auto-refresh
  - Guest-only Routes (Login/Register)
  - User account settings

* 🏗 **Type-Safe Architecture** 
  - Full TypeScript Support
  - Type-safe Appwrite SDK usage
  - Strongly typed Store & API layer

* 🔧 **Backend Integration**
  - Appwrite SDK pre-configured
  - Database CRUD examples

* 📦 **State Management**
  - Pinia for global state
  - Reactive session handling
  - Persistent auth state
  - Type-safe stores 

---

## 📁 Project Structure

```text
src/
├── api/            # API Service Layer (Appwrite SDK wrappers)
│   ├── client.ts   # Appwrite initialization
│   └── posts.ts    # CRUD methods for Blog collection (example)
├── stores/         # Global State (Pinia)
│   └── auth.ts     # User session & reactive auth state
├── router/         # Routing logic & Protected Routes (Middlewares)
├── views/          # Page components (minimal logic)
├── components/     # UI Components
└── App.vue         # Root component with layout logic

```

---

## ⚙️ Installation & Setup

### 1. Clone and Install

```bash
git clone https://github.com/martykr/appwrite-vue-starterkit
cd appwrite-vue-starterkit
npm install

```

### 2. Configure Appwrite

1. Create a project at [Appwrite Cloud](https://cloud.appwrite.io/).
2. Add a **Web App** platform and input your hostname (usually `localhost`).
3. Create a **Database** named `main`.
4. Create a **Collection** named `posts` with the following attributes:
* `title` (string, required)
* `content` (string, size 5000, required)
* `user_id` (string, required)


5. **Important:** Under Collection Settings, enable **Document Security**.

### 3. Environment Variables

Edit `.env` file with your credentials.

### 4. Run the Project

```bash
npm run dev

```

---

## 🔐 Authentication Flow

The starter kit uses **Pinia** to manage the user session.

* **Protected Routes:** Routes requiring login are marked with `meta: { requiresAuth: true }` in `src/router/index.ts`.
* **Guest Routes:** Routes like Login/Register use `meta: { guestOnly: true }` to redirect already-logged-in users.
* **Email Confirmation:** Email confirmation required with `meta: { requiresVerified: true }`.

---

## 📝 How to use the CRUD (Blog Example)

### Adding a new Service

1. To add a new feature (e.g., "Projects"), create a new file in `src/api/projects.ts` and define your methods:

```typescript
export const projectsApi = {
    async list() { ... },
    async create(data) { ... }
}
```
2. Create your views.

Or you can structure the project however you like.

---

## 💡 Developer Notes

**Security:** Always enforce permissions in the Appwrite Console, as frontend checks can be bypassed.
