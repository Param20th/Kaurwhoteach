# Kaurwhoteach — Premium Mathematics Tuition Website

A production-grade, editorial mathematics education web platform for Classes 6–12 built for **Kaurwhoteach**. The website pairs mathematical artistry with rigorous pedagogy, featuring an interactive WebGL2 Liquid Sculpture Hero in rust red and warm tan, a continuous mathematical equation canvas, an animated vector female teacher character, curriculum feature modules, and a fully functional enquiry system with Supabase and REST API persistence.

---

### User Review & Critical Decisions

> [!IMPORTANT]
> The following key decisions were confirmed through Phase 1 clarification:
> - **Liquid Sculpture Hero Role**: Integrated directly into the hero section as the centerpiece focal visual, customized with a Warm Ivory background (`#FAF7F2`), Rust Red (`#A3472F`) particles, and Warm Tan (`#D7B58D`) accents.
> - **Brand Identity**: Headlined as **Kaurwhoteach** with the editorial tagline *"Mathematics, Made Beautifully Simple."*
> - **Backend & Persistence**: Configured for Supabase PostgreSQL database storage with an automated fallback API proxy route supporting local persistence and live Supabase client syncing.

---

## 1. Overview & Core Concept

- **What It Does**: Presents a high-end educational brand website for specialized mathematics tuition (strictly Classes 6–12). Parents and students can explore teaching credentials, understand the conceptual teaching methodology, review the structured curriculum offerings, test an interactive equation sandbox, and submit detailed consultation enquiries.
- **Target Audience / Persona**: Parents of students in Grades 6 through 12 seeking serious, conceptual mathematics tuition with personalized attention (CBSE, ICSE, State Board, Canadian Curriculum), and ambitious students preparing for advanced math.
- **Key Value**: Replaces anxiety with conceptual clarity. Communicates gold-medalist academic prestige and individualized patience without the visual clutter of generic commercial tutoring portals.

---

## 2. User Experience & Visual Design

### Key User Flows
1. **Hero Immersion**: User lands on an editorial two-column layout. The left column presents the high-impact Playfair Display headline, supporting value proposition, and two clear CTAs (*Book a Free Enquiry* and *Explore Our Classes*). The right column reveals the interactive WebGL2 Liquid Sculpture Hero that flows like fluid when touched or hovered, settling back into crisp mathematical curves.
2. **Teacher Credentials & Animated Character**: Scrolling seamlessly over the continuous mathematical backdrop reveals the teacher section (*"Great Teaching Changes Everything"*). An original animated 2D vector female teacher illustration features gentle idle breathing, a floating equation near her hand, and animated geometric constructions. Below, a crisp 3-column statistics strip displays verified track records (`1000+ Students Taught`, `3 Years Track Record`, `100% Passing Rate`).
3. **Features & Curriculum Grid**: 6 thoughtfully designed editorial cards detail Classes 6–12 curriculum, flexible scheduling, live 1-on-1 Zoom sessions, dedicated doubt-clearing, practical conceptual reasoning, and personalized tracking.
4. **Transparent Pricing & Multi-Channel Contact**: Explains the bespoke nature of personalized tuition (*"Contact for Pricing"*). Users can click direct WhatsApp chat (`wa.me` deep link with prefilled message), Email (`mailto:` link), or submit the comprehensive 12-field Enquiry Form with real-time validation and instant confirmation.

### Visual Identity & Theme Tokens
- **Rust Red (`#A3472F`)**: Dominant brand color, section titles, primary accents.
- **Flame Orange (`#E86C35`)**: Intentional focal energy, primary CTA buttons, active states.
- **Warm Tan (`#D7B58D`)**: Decorative geometric diagrams, secondary button borders, soft surface accents.
- **Warm Ivory (`#FAF7F2`)**: Continuous warm canvas background unifying all four sections.
- **Deep Espresso (`#30251F`)**: High-contrast, accessible body text and typography.
- **Muted Brown (`#776A60`)**: Supporting metadata, field hints, and captions.

### Typography
- **Display**: *Playfair Display* for hero headline, section titles, and numerical metrics.
- **UI & Prose**: *Plus Jakarta Sans* for navigation, body text, form controls, and CTAs.
- **Tabular & Code**: `tabular-nums` for all statistics and form inputs.

```
┌───────────────────────────────────────────────────────────────────────────┐
│ Top Navigation Bar: [Kaurwhoteach] ── [About · Features · Pricing] ── [Book Enquiry] │
├─────────────────────────────────────┬─────────────────────────────────────┤
│ Hero Left:                          │ Hero Right:                         │
│ • Eyebrow: Independent Studio       │ • WebGL2 Liquid Sculpture Hero      │
│ • Headline: Mathematics,            │   (Rust Red / Warm Tan particles)   │
│   Made Beautifully Simple.          │ • Fluid cursor wake physics         │
│ • Paragraph: Classes 6–12           │ • Non-intrusive interactive canvas  │
│ • [Book a Free Enquiry] [Explore]   │                                     │
├─────────────────────────────────────┴─────────────────────────────────────┤
│ Continuous Mathematical Canvas (Floating SVGs: ∫ f(x)dx, π, a²+b²=c², grids)│
├─────────────────────────────────────┬─────────────────────────────────────┤
│ Teacher Credentials:                │ Animated Character & Visual:        │
│ • M.Sc. Math · B.Ed. · Gold Medalist│ • Original 2D vector female teacher │
│ • Canadian Math Specialist          │ • Idle breathing & floating formula │
│ • Conceptual approach copy          │ • Warm tan/rust attire & chalkboard │
├─────────────────────────────────────┴─────────────────────────────────────┤
│ Key Statistics: [1000+ Taught]  │  [3 Years Record]  │  [100% Pass Rate]  │
├───────────────────────────────────────────────────────────────────────────┤
│ Features: 6 Editorial Cards (Classes 6-12, Zoom Live, Doubt Solving, etc.)│
├───────────────────────────────────────────────────────────────────────────┤
│ Pricing & Contact:                                                        │
│ • Contact for Pricing Card  • WhatsApp Action  • Direct Email Action      │
│ • 12-Field Enquiry Form (Student/Parent info, Class 6-12, Curriculum, etc.)│
└───────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Key Product Decisions & Trade-Offs

- **WebGL2 Liquid Sculpture Hero Integration**:
  - *Decision*: Integrate the provided `liquid-sculpture-hero.tsx` into `/components/ui/` with custom color presets (`bg: #FAF7F2`, `textColor: #30251F`, `accentColor: #A3472F`, particles sampled from custom mathematics/organic vector visuals).
  - *Why*: Delivers an awe-inspiring first impression while adhering to the anti-slop rule (no generic clip art or stock photos).
- **Continuous Mathematical Canvas (`MathBackground.tsx`)**:
  - *Decision*: A unified fixed/absolute background layer utilizing pure SVG paths and lightweight CSS translation animations (`3%–7%` opacity) across all four sections, completely avoiding layout shifts or heavy canvas loops.
  - *Why*: Guarantees continuous visual identity across the entire page without jarring section background cuts.
- **Animated Female Teacher (`AnimatedTeacher.tsx`)**:
  - *Decision*: Custom layered SVG vector illustration with subtle CSS/Motion keyframes (gentle floating, arm posture, floating quadratic equation card, geometric halo).
  - *Why*: Fully satisfies the mandatory requirement for an original illustrated character without relying on real photos or cartoonish avatars.
- **Supabase & Backend Architecture**:
  - *Decision*: Dual-mode persistence. Provide full client-side and server-side Supabase client configuration with a SQL table schema (`inquiries`), accompanied by an Express/FastAPI API endpoint (`/api/inquiries`, `/api/health`, `/api/site-config`) that writes to SQLite / local storage and mirrors to Supabase when environment keys are set.
  - *Why*: Ensures the application works out-of-the-box in the preview sandbox without failing if Supabase API keys are not immediately configured, while offering instantaneous Supabase integration upon setting environment variables.

---

## 4. Technical Architecture & Data Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                       Browser Client                        │
│                                                             │
│  ┌─────────────────────── App.tsx ──────────────────────┐  │
│  │  ┌───────────────── Header.tsx ──────────────────┐   │  │
│  │  │ Wordmark · Anchor Links · Primary Action CTA  │   │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  │  ┌─────────────── MathBackground.tsx ─────────────┐  │  │
│  │  │ Subtle drifting SVGs (Calculus, Geometry, π)   │  │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  │  ┌──────── HeroSection.tsx / SculptureHero ───────┐  │  │
│  │  │ Two-column editorial split + WebGL2 physics    │  │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  │  ┌─────────────── TeacherSection.tsx ────────────┐  │  │
│  │  │ Credentials + AnimatedTeacher.tsx + StatsRow   │  │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  │  ┌────────────── FeaturesSection.tsx ─────────────┐  │  │
│  │  │ 6 Editorial Feature Cards with Motion hover    │  │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  │  ┌────────── PricingContactSection.tsx ───────────┐  │  │
│  │  │ Transparent Pricing · WhatsApp · ContactForm  │  │  │
│  │  └───────────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────┬──────────────────────────────┘
                               │ POST /api/inquiries
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                    API Server Layer                         │
│  • GET  /api/health       -> System status                  │
│  • GET  /api/site-config  -> Public contact info & brand    │
│  • POST /api/inquiries    -> Zod validation, sanitization   │
├──────────────────────────────┬──────────────────────────────┤
│                              │                              │
│   Primary Storage            │   Supabase Sync (when env)   │
│   ▼                          │   ▼                          │
│  [ SQLite / Inquiries Store] │  [ Supabase Table: inquiries]│
└──────────────────────────────┴──────────────────────────────┘
```

### Data Schema (`inquiries`)
- `id` (UUID / text)
- `student_name` (string, required)
- `parent_name` (string, required)
- `parent_email` (string, validated email, required)
- `parent_whatsapp` (string, validated phone, required)
- `student_class` (enum: Class 6, 7, 8, 9, 10, 11, 12, required)
- `curriculum` (enum: CBSE, ICSE, State Board, Canadian, Other, required)
- `preferred_schedule` (string: Weekday Evenings, Weekend Mornings, Custom, required)
- `preferred_time_slot` (string, required)
- `time_zone` (string, default detected browser tz, required)
- `learning_requirements` (text, optional)
- `additional_message` (text, optional)
- `consent_given` (boolean, strictly true required)
- `created_at` (timestamp ISO)

---

## 5. Verification & Testing Plan

1. **Compilation & Linting**:
   - Verify `compile_applet` succeeds with zero TypeScript errors.
   - Verify Tailwind CSS v4 styling rules render correctly without console warnings.
2. **WebGL2 Liquid Sculpture**:
   - Verify the WebGL2 canvas initializes smoothly with fallback graceful degradation if WebGL2 is restricted.
   - Verify interaction events (pointer moves, clicks) trigger fluid wake without frame drops.
3. **Form & API Integration**:
   - Submit valid test enquiries and confirm real-time success feedback and error boundary states.
   - Test validation errors (invalid email, missing consent, invalid phone).
   - Test WhatsApp deep link generation with prefilled student details.
4. **Responsive Layouts**:
   - Test mobile (360px, 390px), tablet (768px), and desktop (1024px, 1440px).
   - Confirm zero horizontal overflow.
