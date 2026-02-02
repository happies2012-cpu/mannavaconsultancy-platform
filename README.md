# Mannava Consultancy - Professional Visa & Immigration Services Platform

A modern, production-ready visa and immigration consultancy platform built with React, TypeScript, Vite, and Supabase.

## 🚀 Features

### Core Features
- ✅ **User Authentication** - Secure login/registration with Supabase Auth
- ✅ **Role-Based Access Control** - Admin, Consultant, and User roles
- ✅ **Visa Application Management** - Complete application workflow
- ✅ **Document Upload** - Secure document storage with Supabase Storage
- ✅ **UPI Payment Integration** - Seamless payment processing
- ✅ **Live Chat Support** - Real-time customer support messaging
- ✅ **Email Notifications** - Automated status update emails
- ✅ **Visa Eligibility Calculator** - Points-based eligibility assessment
- ✅ **Application Tracking** - Real-time application status tracking
- ✅ **Responsive Design** - Mobile-first, fully responsive UI

### Technical Features
- 🎨 **Modern UI** - Built with shadcn/ui and Tailwind CSS
- 🔒 **Security** - Content Security Policy, XSS protection
- ⚡ **Performance** - Lazy loading, code splitting, optimized images
- 🌙 **Dark Mode** - System-aware theme switching
- 📱 **PWA Ready** - Progressive Web App capabilities
- 🎭 **Animations** - Smooth Framer Motion animations
- 🖼️ **3D Graphics** - Modern 3D hero sections

## 📋 Prerequisites

- Node.js 18+ or Bun
- Supabase account
- Git

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd mannavaconsultancy
```

### 2. Install dependencies
```bash
npm install
# or
bun install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_PROJECT_ID=your_project_id
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
VITE_SUPABASE_URL=https://your-project.supabase.co
```

### 4. Database Setup

Run the Supabase migrations:

```bash
# Install Supabase CLI
npm install -g supabase

# Link to your project
supabase link --project-ref your_project_id

# Run migrations
supabase db push
```

The migrations will create:
- User profiles table
- Applications table
- Chat messages table
- User documents table
- Storage buckets
- Row Level Security policies

### 5. Edge Functions Setup

Deploy the email notification edge function:

```bash
supabase functions deploy send-notification-email
```

Set the required environment variable:

```bash
supabase secrets set RESEND_API_KEY=your_resend_api_key
```

## 🚀 Development

Start the development server:

```bash
npm run dev
# or
bun dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
# or
bun run build
```

Preview the production build:

```bash
npm run preview
# or
bun preview
```

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add environment variables
4. Deploy

### Docker

```bash
# Build the image
docker build -t mannavaconsultancy .

# Run the container
docker run -p 3000:3000 mannavaconsultancy
```

## 🗂️ Project Structure

```
mannavaconsultancy/
├── public/
│   ├── favicon.png          # Brand logo favicon
│   ├── apple-touch-icon.png # iOS app icon
│   └── og-image.png         # Social media preview
├── src/
│   ├── assets/              # Images and static files
│   ├── components/          # Reusable components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Site footer
│   │   ├── LiveChat.tsx    # Live chat widget
│   │   ├── DocumentUpload.tsx
│   │   ├── VisaEligibilityCalculator.tsx
│   │   └── UPIPayment.tsx
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/              # Custom hooks
│   ├── integrations/       # External integrations
│   │   └── supabase/
│   ├── lib/                # Utility functions
│   ├── pages/              # Page components
│   └── main.tsx           # App entry point
├── supabase/
│   ├── functions/          # Edge functions
│   └── migrations/         # Database migrations
├── .env                    # Environment variables
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts
```

## 🔑 Key Components

### LiveChat
Real-time customer support chat with Supabase Realtime subscriptions.

### DocumentUpload
Drag-and-drop document upload with Supabase Storage integration.

### VisaEligibilityCalculator
Points-based eligibility calculator for different visa types and countries.

### UPIPayment
Integrated UPI payment system with QR code generation.

## 🔒 Security Features

- Content Security Policy (CSP) headers
- XSS protection
- CSRF protection
- Row Level Security (RLS) on all database tables
- Secure file uploads with type validation
- Environment variable protection

## 🎨 Customization

### Branding
- Logo: Replace `/public/favicon.png`
- Colors: Edit `tailwind.config.ts`
- Fonts: Update in `index.css`

### Theme
The app supports light/dark modes. Theme colors are defined in `index.css` using CSS variables.

## 📊 Database Schema

### profiles
- User profile information
- Role management (user, consultant, admin)

### applications
- Visa application data
- Status tracking
- Document references

### chat_messages
- Real-time chat messages
- User-support conversations

### user_documents
- Document metadata
- Verification status
- File references

## 🧪 Testing

```bash
# Run linter
npm run lint

# Type check
npm run type-check
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_PROJECT_ID` | Supabase project ID | Yes |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase anon/public key | Yes |
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential.

## 🆘 Support

For support, email support@mannavaconsultancy.com or use the live chat feature.

## 🎯 Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] AI-powered document verification
- [ ] Video consultation booking
- [ ] Integration with embassy APIs

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Backend powered by [Supabase](https://supabase.com/)
- Icons from [Lucide](https://lucide.dev/)
- Animations with [Framer Motion](https://www.framer.com/motion/)

---

**Mannava Consultancy** - Your Gateway to Global Opportunities 🌍✈️
