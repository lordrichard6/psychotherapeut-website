# Praxis für Psychotherapie - Website

Eine moderne, professionelle Website für eine psychotherapeutische Praxis, entwickelt mit Next.js, TypeScript, Tailwind CSS und shadcn/ui.

## Features

- 🎨 Modernes, responsives Design
- 🌙 Dark Mode Unterstützung
- 📱 Mobile-first Ansatz
- ⚡ Optimiert für Performance
- ♿ Barrierefreie Navigation
- 🇩🇪 Vollständig auf Deutsch

## Technologie-Stack

- **Next.js 16** - React Framework
- **TypeScript** - Typsichere Entwicklung
- **Tailwind CSS v4** - Utility-first CSS Framework
- **shadcn/ui** - Hochwertige UI-Komponenten
- **Radix UI** - Unstyled, zugängliche Komponenten
- **Lucide React** - Moderne Icons

## Entwicklung

### Voraussetzungen

- Node.js 18+ 
- npm, yarn, pnpm oder bun

### Installation

```bash
npm install
```

### Entwicklungsserver starten

```bash
npm run dev
```

Öffnen Sie [http://localhost:3000](http://localhost:3000) in Ihrem Browser.

### Build für Produktion

```bash
npm run build
npm start
```

## Projektstruktur

```
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx    # Root Layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Globale Styles
│   ├── components/       # React Komponenten
│   │   ├── ui/          # shadcn/ui Komponenten
│   │   ├── header.tsx   # Navigation
│   │   ├── hero.tsx     # Hero Section
│   │   ├── about.tsx    # Über mich
│   │   ├── services.tsx # Therapieangebot
│   │   ├── contact.tsx  # Kontakt
│   │   └── footer.tsx   # Footer
│   └── lib/            # Utilities
└── public/             # Statische Assets
```

## Anpassungen

### Inhalte anpassen

Die Inhalte können in den jeweiligen Komponenten-Dateien angepasst werden:

- `src/components/hero.tsx` - Hero-Bereich
- `src/components/about.tsx` - Über mich Sektion
- `src/components/services.tsx` - Therapieangebot
- `src/components/contact.tsx` - Kontaktinformationen

### Styling anpassen

Die Farben und das Theme können in `src/app/globals.css` angepasst werden.

## Deployment

Die einfachste Möglichkeit zur Bereitstellung ist [Vercel](https://vercel.com):

1. Push Sie den Code zu GitHub
2. Importieren Sie das Projekt in Vercel
3. Vercel erkennt automatisch Next.js und konfiguriert alles

## Lizenz

Privat - Alle Rechte vorbehalten
