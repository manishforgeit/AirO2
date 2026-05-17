# AirO2 Aerospace - Cinematic Website

A premium, cinematic aerospace startup website showcasing sustainable aviation innovation.

## 🚀 Features

### Pages
1. **Home** - Hero section with cinematic cloud atmosphere and mission statement
2. **Vision** - Core pillars and limitless sky philosophy
3. **Aircraft Concept** - Technical specifications and design features
4. **Technology** - Battery systems, AI flight control, electric propulsion
5. **Sustainability** - Zero emissions commitment and environmental impact
6. **Research & Innovation** - Academic partnerships and breakthrough research
7. **Founder Story** - Founder's journey with timeline and vision
8. **Contact** - Contact form with EmailJS integration

### Design Features
- ✨ **Cinematic Atmosphere** - Premium luxury feel inspired by SpaceX, Apple, Tesla
- 🎨 **Glassmorphism UI** - Subtle blur effects and elegant borders
- 🌈 **Emerald & Cyan Gradients** - Sophisticated color palette (not excessive neon)
- ☁️ **Atmospheric Backgrounds** - Real cloud images from Unsplash
- 🎬 **Smooth Animations** - Motion/React powered transitions
- 📱 **Fully Responsive** - Works on all devices
- 🖱️ **Enhanced Hover Effects** - All buttons and cards have smooth hover animations
  - Scale and lift effects on cards
  - Shadow glow on buttons
  - Image zoom on hover
  - Partner cards expand on hover

### Interactive Elements
- 💬 **Floating WhatsApp Button** - Always visible for instant contact
- 📧 **EmailJS Contact Form** - Integrated email submission
- 🧭 **Smooth Navigation** - React Router with transparent navbar
- 📜 **Custom Scrollbar** - Emerald gradient scrollbar
- 🎯 **Selection Highlight** - Custom text selection color

## 📞 Contact Information

- **Email:** manishdemoacc@gmail.com
- **Phone:** +91 86103 36533
- **WhatsApp:** [Click to Chat](https://wa.me/918610336533)

## 🛠️ Technologies Used

- **React** - UI framework
- **TypeScript** - Type safety
- **React Router** - Navigation
- **Tailwind CSS v4** - Styling
- **Motion/React** - Animations
- **EmailJS** - Contact form
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## 📋 Setup Instructions

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure EmailJS
See [EMAILJS_SETUP.md](./EMAILJS_SETUP.md) for detailed instructions.

Quick steps:
- Open `src/app/pages/Contact.tsx`
- Replace `YOUR_SERVICE_ID` with your EmailJS Service ID
- Replace `YOUR_PUBLIC_KEY` with your EmailJS Public Key
- Template ID `template_otsxn6r` is already configured

### 3. Run Development Server
The Vite dev server is already running in this environment.

## 🎨 Design Philosophy

**Cinematic, Not Cyberpunk**
- Luxury minimalism over gaming aesthetics
- Atmospheric realism over artificial futurism
- Emotional storytelling through UI
- Premium typography and spacing
- Soft glowing highlights, not excessive neon

**Visual Atmosphere**
- Realistic clouds and fog
- Cinematic sunlight glow
- Environmental haze and depth
- Layered sky atmospheres
- Smooth cloud transitions

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── ui/           # Shadcn UI components
│   │   ├── Navbar.tsx    # Navigation bar
│   │   ├── Root.tsx      # Layout wrapper
│   │   └── WhatsAppFloat.tsx
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Vision.tsx
│   │   ├── AircraftConcept.tsx
│   │   ├── Technology.tsx
│   │   ├── Sustainability.tsx
│   │   ├── Research.tsx
│   │   ├── FounderStory.tsx
│   │   └── Contact.tsx
│   ├── routes.tsx        # React Router config
│   └── App.tsx           # Main app component
├── styles/
│   ├── fonts.css         # Inter font import
│   └── theme.css         # Tailwind theme & custom styles
└── imports/
    └── Manish_T.jpg      # Founder photo
```

## 🎯 Key Components

### Navbar
- Transparent with blur effect
- Smooth scroll-based opacity
- Active page highlighting
- Premium CTA button

### WhatsApp Float
- Fixed bottom-right position
- Pulse animation
- Direct link to WhatsApp chat
- Appears on all pages

### Contact Form
- EmailJS integration
- Form validation
- Success/error toast notifications
- Smooth submit animation

## 🌟 Hover Effects

All interactive elements feature premium hover effects:

### Buttons
- Scale increase (1.05x)
- Glow shadow effects
- Active press animation (0.95x scale)
- Smooth 300ms transitions

### Cards
- Lift effect (-8px Y translation)
- Scale increase (1.02x)
- Border color change
- Shadow glow appearance

### Images
- Zoom effect (1.05x scale)
- Maintains aspect ratio
- Smooth 500-700ms transition

### Links
- Color change to emerald
- Smooth transitions

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Flexible grid layouts
- Touch-friendly buttons
- Optimized font sizes

## 🎨 Color Palette

### Primary Colors
- **Black:** #000000 (backgrounds)
- **Emerald:** #10b981 → #34d399 (primary accent)
- **Cyan:** #06b6d4 → #22d3ee (secondary accent)
- **White:** Various opacities for text and borders

### Gradients
- Emerald to Cyan (primary buttons)
- Atmospheric overlays (emerald/cyan with low opacity)

## 📝 Notes

- Do NOT run `vite build` - this environment handles builds automatically
- Do NOT modify `__figma__entrypoint__.ts` - it's auto-generated
- The dev server is already running - no need to start manually
- Images use Unsplash for atmospheric aerospace photos

## 🚀 Future Enhancements

Potential additions:
- 3D aircraft model viewer
- Animated technical diagrams
- Video backgrounds
- Interactive timeline
- Newsletter signup
- Blog section
- Career opportunities page

## 📄 License

All rights reserved - AirO2 Aerospace

---

**Built with ❤️ for sustainable aviation innovation**
