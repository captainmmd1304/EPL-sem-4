# BoutiqueKart

BoutiqueKart is a premium, curated e-commerce marketplace frontend designed for small-scale Indian boutiques, home-based fashion businesses, and independent designers. This project serves as a polished, investor-demo ready application that bridges the gap between regional designers and fashion-conscious shoppers across India.

## Features & Screens
The application includes 5 fully responsive, high-fidelity screens:
1. **Landing Page (`/`)**: A dynamic, trust-building storefront with a distinct brand identity.
2. **Customer Marketplace (`/marketplace`)**: A complete shopping experience featuring categorized filtering, elegant product hover states, and clear typography.
3. **Seller Dashboard (`/seller/dashboard`)**: A practical, Shopify-inspired back-office showing active orders, inventory alerts, and revenue tracking.
4. **Vendor Onboarding (`/seller/onboarding`)**: A multi-step contextual registration flow tailored for Indian boutiques (GSTINs, Catalog setup, Bank Details).
5. **Smart Insights (`/seller/insights`)**: An "Explainable AI" dashboard that provides transparent, actionable metrics and product recommendations for sellers.

## Tech Stack
React + Vite + TypeScript.
Styled with **Tailwind CSS v3** (`postcss`, `autoprefixer`).
Icons provided by **Lucide React**.
Animations handled by **Framer Motion**.

## Design Philosophy 
BoutiqueKart abandons the generic "SaaS dashboard" and "AI wireframe" aesthetic in favor of a warm, editorially driven layout. 
**Brand Colors:** Deep Plum (`#4a0e2e`), Ivory (`#fdfbf7`), Dusty Rose, True Charcoal, and soft Gold accents.
**Typography:** Outfit (Headings) & Inter (Body) for excellent legibility and a refined character.

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Installation
1. Clone the repository and navigate into the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
To start the local Vite development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173/` in your browser to view the application.

### Building for Production
```bash
npm run build
```
The compiled assets will be placed in the `/dist` directory.
