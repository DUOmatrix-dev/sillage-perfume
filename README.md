 Sillage — Premium Fragrance Experience

Sillage is a modern, premium fragrance discovery and e-commerce platform designed to make exploring perfumes an immersive experience.

The platform allows users to discover carefully curated fragrances, explore scent profiles, experiment with perfume layering, and create personalized discovery kits.

 Features

- Premium Homepage: Elegant landing page showcasing the Sillage fragrance experience.
- Fragrance Collection: Explore a curated collection of premium perfumes.
- Scent Profiles: Discover top, heart, and base notes of individual fragrances.
- Fragrance Wardrobes: Explore themed perfume collections and layering combinations.
- Perfume Layering: Discover recommended combinations for creating unique fragrance experiences.
- Interactive Shopping Bag: Add perfumes and manage shopping selections.
- Discovery Kits: Create personalized fragrance discovery sets.
- Search Functionality: Search and explore available fragrances.
- Interactive Animations: Smooth transitions and visual effects for an engaging experience.
- **Responsive Design:** Designed for a modern browsing experience across screen sizes.

 Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Motion
- Lucide React
- Google GenAI SDK

 📁 Project Structure

```text
sillage/
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── BottleArtwork.tsx
│   │   ├── WardrobeSplitStage.tsx
│   │   ├── ScentBar.tsx
│   │   ├── DiscoveryAndFooter.tsx
│   │   ├── BagDrawer.tsx
│   │   ├── SearchModal.tsx
│   │   └── CustomCursor.tsx
│   ├── data/
│   │   └── perfumes.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

 Getting Started

 Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/sillage.git
```

 2. Navigate into the Project

```bash
cd sillage
```

 3. Install Dependencies

```bash
npm install
```

 4. Configure Environment Variables

Create a `.env.local` file in the project root if you need the Google GenAI integration.

Use `.env.example` as your reference and provide your own API credentials.

Never commit your actual API keys to GitHub.

 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access the application.

 Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

 Type Checking

Run the TypeScript checks using:

```bash
npm run lint
```

 Design Philosophy

Sillage embraces a minimalist luxury aesthetic, combining:

- Elegant typography
- Refined fragrance imagery
- Warm neutral backgrounds
- Sophisticated product presentation
- Smooth interactions and animations

The goal is to transform perfume discovery into a personalized digital experience.

 Project Status

Active Development.

 License

This project is currently not distributed under a specified open-source license.



Sillage — Discover Your Signature Scent.
