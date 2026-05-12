# DeviceView – Responsive Design Simulator

A beautiful, full-featured device simulator built with Next.js 14. Preview any website across multiple device sizes instantly.

## ✨ Features

- **4 View Modes**: Single device, Compare (up to 4 devices), Responsive breakpoints, All sizes
- **23+ Real Devices**: iPhones, iPads, MacBooks, Galaxy, Pixel, OnePlus, Xiaomi, Surface, ThinkPad
- **Authentic Device Frames**: Realistic phone/tablet/laptop/desktop frames with hardware details
- **Responsive Breakpoints**: Preview at 320, 375, 425, 768, 1024, 1280, 1440, 1920px
- **Custom Viewport**: Set exact pixel dimensions with sliders
- **Zoom Control**: 10%–100% zoom slider
- **Orientation Toggle**: Portrait & landscape for phones/tablets
- **Status Bar**: Simulated status bar with live time
- **Quick Sites**: One-click access to popular sites
- **Copy Dimensions**: Copy viewport size to clipboard
- **SEO Ready**: Full metadata, OpenGraph, sitemap, robots.txt, JSON-LD schema

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with SEO metadata
│   ├── page.tsx         # Main simulator page
│   ├── globals.css      # Design system & styles
│   ├── sitemap.ts       # Auto-generated sitemap
│   └── robots.ts        # SEO robots.txt
└── components/
    ├── devices.ts        # Device definitions & types
    └── DeviceFrame.tsx   # Device frame components
```

## 🎨 Design System

- **Color Palette**: Deep dark background with purple accent (#6c63ff), pink (#ff6584), green (#43e97b)
- **Typography**: DM Sans + Space Mono monospace
- **Effects**: Glass morphism, glow animations, smooth transitions
- **Responsive**: Works on all screen sizes

## 📱 Supported Devices

### Phones
- iPhone 15 Pro, iPhone 14, iPhone SE
- Samsung Galaxy S24 Ultra, S23
- Google Pixel 8 Pro
- OnePlus 12, Xiaomi 14

### Tablets
- iPad Pro 13", iPad Air, iPad Mini
- Samsung Galaxy Tab S9+
- Microsoft Surface Pro 9

### Laptops
- MacBook Air 13", MacBook Pro 14"/16"
- Dell XPS 13, Lenovo ThinkPad X1
- Microsoft Surface Laptop 5

### Desktops
- Full HD 1080p, QHD 2K, 4K Ultra HD

## 🔧 Configuration

Edit `src/components/devices.ts` to add custom devices.

Update `src/app/layout.tsx` metadata to match your domain.

## 📦 Tech Stack

- **Next.js 14** – App Router
- **TypeScript** – Type safety
- **Tailwind CSS** – Utility styles
- **React 18** – UI framework

## 📄 License

MIT
