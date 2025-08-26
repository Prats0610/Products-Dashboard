# Product & Supplier Dashboard

An interactive full-stack web application built with **Next.js, TypeScript, Tailwind CSS, and Recharts**, implementing product browsing, filtering, visualization, and supplier management.

---

## Features

### Core Functionality

- **Products Dashboard**

  - Pagination with total count
  - Category & status filtering
  - Search bar with debounced input
  - Sorting & ordering (newest, price, stock)
  - Card view & table view toggle
  - Product modal for details

- **Suppliers Dashboard**

  - Accessible via **Tabs (Products | Suppliers)**
  - Displays suppliers from mock API
  - Extendable to real API

- **Data Visualization**
  - **Category Donut Chart** (Recharts) with tooltips showing category name, count, and percentage
  - Hover interactions for clarity

### UI/UX Enhancements

- **Figma-aligned layout** (grid, spacing, typography)
- **Carousel banner** with dots navigation
- **Framer Motion animations** for smooth transitions
- **Responsive design** (mobile-first grid)
- **Clear all filters button**
- **Dark mode support** via Tailwind

### Error Handling

- **Local ErrorBoundary**: Wraps Products/Suppliers section to catch UI errors
- **Global error page (`app/error.tsx`)**: Handles unhandled runtime errors with reset button

---

## 🛠️ Tech Stack

- **Next.js 14 (App Router)**
- **React 18 + TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **API Routes** (`/api/products`, `/api/suppliers`) with query param handling

---

## 📂 Project Structure

src/
├── app/
│ ├── page.tsx # Products + Suppliers (with tabs)
│ ├── api/products  
│ ├── api/suppliers # Suppliers API (mock)
| |── api/error.tsx # Global error fallback
├── components/
│ ├── Breadcrumbs.tsx
│ ├── Carousel.tsx
│ ├── CategoryDonut.tsx
│ ├── Filters.tsx
│ ├── Pagination.tsx
│ ├── ProductCard.tsx
│ ├── ProductModal.tsx
│ ├── ProductTable.tsx
| ├── ErrorBoundary.tsx
| ├── Navbar.tsx
| ├── SearchSortBar.tsx
│ └── ThemeToggle.tsx

## Running Locally

```bash
git clone <repo-url>
cd project
npm install
npm run dev
```

## Checkboxes

- **Frontend Creativity**: ✔ Animations, carousel, donut chart, toggle views
- **Frontend Craft**: ✔ Typed, responsive, accessible basics
- **Functionality**: ✔ Pagination, filtering, sorting, search, tabs
- **Backend Basics**: ✔ API routes with params, mock suppliers API
- **Code Quality**: ✔ Clean, modular, TypeScript, ErrorBoundary
