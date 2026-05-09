# LimkoSphere 🎓

**All-in-One Student Companion for Limkokwing University of Creative Technology — Sierra Leone**

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Login Credentials

### Student (Sign Up)
Create a new account via the Sign Up form with your details.
Or use any email + any password (4+ chars) to demo as a student.

### Admin
- **Email:** `admin@limkokwing.edu.sl`
- **Password:** `admin123`

---

## Project Structure

```
src/
├── main.jsx                    # Entry point
├── App.jsx                     # Root router (auth → student | admin)
├── index.css                   # Global styles & CSS variables
│
├── context/
│   └── AppContext.jsx           # Global state (user, students, assignments, materials, toasts)
│
├── data/
│   └── constants.js            # Static data: faculties, timetable, sample students/assignments
│
├── utils/
│   └── helpers.js              # Utility functions + Claude API caller
│
├── components/
│   ├── UI.jsx                  # Shared components: Btn, Badge, Panel, StatCard, Modal, FormInput, etc.
│   └── AuthLogo.jsx            # Logo used on auth screens
│
├── pages/
│   ├── AuthSignIn.jsx          # Sign in screen
│   ├── AuthSignUp.jsx          # Sign up screen (name, DOB, faculty, course, semester, email, ID, password)
│   │
│   ├── student/
│   │   ├── StudentShell.jsx    # Mobile layout: topbar + bottom nav + page router
│   │   ├── StudentHome.jsx     # Dashboard with today's classes, assignments, AI banner
│   │   ├── StudentTimetable.jsx# Weekly schedule with day tabs
│   │   ├── StudentMaterials.jsx# Course materials with "Ask AI" per item
│   │   ├── StudentAssignments.jsx # Tracker with priority, progress, mark done, AI help
│   │   ├── StudentAI.jsx       # Live Claude-powered chat tutor
│   │   └── StudentProfile.jsx  # Profile with settings and sign out
│   │
│   └── admin/
│       ├── AdminShell.jsx      # Desktop layout: sidebar + topbar + page router
│       ├── AdminOverview.jsx   # KPI cards, submissions table, activity feed
│       ├── AdminAnalytics.jsx  # Chart.js: grade dist, faculty enrollment, trends
│       ├── AdminGrading.jsx    # Grade all assignments with sliders + bulk CSV upload
│       ├── AdminMaterials.jsx  # Upload + manage course materials
│       ├── AdminTimetable.jsx  # View + add class slots
│       ├── AdminStudents.jsx   # Full CRUD: search, filter, view, add, delete students
│       ├── AdminLecturers.jsx  # Lecturer roster management
│       └── AdminSettings.jsx  # University info, grading scale, notifications
```

---

## Features

### Student App (Mobile-First)
- 🔐 Sign up / Sign in with localStorage persistence
- 🏠 Dashboard with today's schedule and pending assignments
- 🗓 Weekly timetable with day navigation
- 📚 Course materials with one-click AI context
- ✅ Assignment tracker with priority flags, progress bars, mark-done
- 🤖 Live AI Study Assistant (Claude API) — personalized to student profile
- 👤 Profile page with settings

### Admin Dashboard (Desktop)
- 📊 Overview with KPIs, recent submissions, activity feed
- 📈 Analytics with Chart.js (grade distribution, faculty enrollment, trends)
- ✏️ Assignment grading with score sliders + letter grade auto-calculation
- 📚 Material upload with course/semester/type tagging
- 🗓 Timetable management with add-slot modal
- 👥 Student management: search, filter, view profile, add new, delete
- 👨‍🏫 Lecturer roster management
- ⚙️ Settings: university info, grading scale, notification toggles

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Routing | React Router DOM v6 |
| State | React Context API |
| Charts | Chart.js + react-chartjs-2 |
| AI | Anthropic Claude API (claude-sonnet) |
| Storage | localStorage (MVP) |
| Styling | Pure CSS-in-JS + CSS variables |
| Fonts | Cinzel (display) + DM Sans (body) |

---

## Environment & Backend

This is an MVP with localStorage. For production:

1. **Backend:** Connect to NestJS/Express/Supabase for real data persistence
2. **Auth:** Replace localStorage auth with JWT + refresh tokens
3. **Claude API:** Add a proxy server to hide your API key — never expose it client-side in production
4. **File Uploads:** Connect the upload zones to S3, Supabase Storage, or Cloudinary

### Claude API Key (for AI features)
The AI tutor calls the Anthropic API directly. For production, proxy through your backend.
For local development, the API is called from the browser (fine for demo/testing).

---

## Color Palette

| Token | Value | Use |
|---|---|---|
| `--navy` | `#1a1a2e` | Page background |
| `--navy-deep` | `#111126` | Topbar / sidebar |
| `--gold` | `#E8B84B` | Primary accent |
| `--gold-dim` | `#c49a2e` | Gold gradient end |
| `--success` | `#4caf82` | Green states |
| `--danger` | `#e05c5c` | Error / urgent |
| `--info` | `#5b9ef5` | Info / blue |

---

## Build for Production

```bash
npm run build
```

Output goes to `dist/` — deploy to any static host (Netlify, Vercel, GitHub Pages).

---

*Built for Limkokwing University of Creative Technology — Sierra Leone Campus*
