# 📋 Production Deployment Checklist

## Phase 1: Setup & Installation ⚙️

- [ ] Fix file permissions if needed
  ```bash
  sudo chown -R $(whoami) "/Users/mac/Downloads/MANNAVA APPS/mannavaconsultancy"
  ```

- [ ] Install dependencies
  ```bash
  npm install
  ```

- [ ] Verify `.env` file exists with correct values
  - VITE_SUPABASE_PROJECT_ID
  - VITE_SUPABASE_PUBLISHABLE_KEY
  - VITE_SUPABASE_URL

- [ ] Test development server
  ```bash
  npm run dev
  ```

## Phase 2: Database Setup 🗄️

- [ ] Install Supabase CLI
  ```bash
  npm install -g supabase
  ```

- [ ] Link to Supabase project
  ```bash
  supabase link --project-ref xjqkvuzcbyzxmqmzgiqc
  ```

- [ ] Push database migrations
  ```bash
  supabase db push
  ```

- [ ] Verify tables created in Supabase dashboard:
  - [ ] chat_messages
  - [ ] user_documents

- [ ] Verify storage buckets created:
  - [ ] documents

- [ ] Check Row Level Security policies are active

## Phase 3: Edge Functions 🔧

- [ ] Deploy email notification function
  ```bash
  supabase functions deploy send-notification-email
  ```

- [ ] Get Resend API key from https://resend.com

- [ ] Set Resend API key
  ```bash
  supabase secrets set RESEND_API_KEY=your_key_here
  ```

- [ ] Test edge function (optional)
  ```bash
  supabase functions invoke send-notification-email --body '{"to":"test@example.com","subject":"Test","applicationId":"123","status":"submitted","userName":"Test User"}'
  ```

## Phase 4: Testing 🧪

### Authentication Testing
- [ ] Test user registration at `/register`
- [ ] Test email verification (if configured)
- [ ] Test login at `/login`
- [ ] Test password reset at `/forgot-password`
- [ ] Test logout functionality
- [ ] Test protected routes (dashboard, settings)

### Feature Testing
- [ ] Test live chat widget
  - [ ] Open chat
  - [ ] Send message
  - [ ] Check message in database
  - [ ] Test minimize/maximize
  - [ ] Test unread counter

- [ ] Test document upload
  - [ ] Upload PDF file
  - [ ] Upload image file
  - [ ] Test file size validation
  - [ ] Test file type validation
  - [ ] Verify files in Supabase Storage

- [ ] Test visa eligibility calculator
  - [ ] Fill all fields
  - [ ] Calculate score
  - [ ] Check recommendations
  - [ ] Test different scenarios

- [ ] Test UPI payment
  - [ ] Generate QR code
  - [ ] Copy UPI ID
  - [ ] Submit transaction ID
  - [ ] Verify payment status

### UI/UX Testing
- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test on mobile (iOS, Android)
- [ ] Test dark mode toggle
- [ ] Test responsive design
- [ ] Test all navigation links
- [ ] Test hero section animations
- [ ] Test lazy loading images

## Phase 5: Build & Deploy 🚀

- [ ] Run linter
  ```bash
  npm run lint
  ```

- [ ] Fix any lint errors

- [ ] Build for production
  ```bash
  npm run build
  ```

- [ ] Preview production build locally
  ```bash
  npm run preview
  ```

- [ ] Test production build thoroughly

### Deployment Options

#### Option A: Vercel
- [ ] Push code to GitHub
- [ ] Connect repository to Vercel
- [ ] Add environment variables in Vercel
- [ ] Deploy
- [ ] Test deployed site

#### Option B: Netlify
- [ ] Push code to GitHub
- [ ] Connect repository to Netlify
- [ ] Add environment variables in Netlify
- [ ] Set build command: `npm run build`
- [ ] Set publish directory: `dist`
- [ ] Deploy
- [ ] Test deployed site

#### Option C: Custom Server
- [ ] Build the project
- [ ] Upload `dist` folder to server
- [ ] Configure web server (Nginx/Apache)
- [ ] Set up SSL certificate
- [ ] Configure environment variables
- [ ] Test deployed site

## Phase 6: Post-Deployment ✅

- [ ] Configure custom domain
- [ ] Set up SSL certificate (if not auto)
- [ ] Test all features on production
- [ ] Set up error monitoring (Sentry, LogRocket, etc.)
- [ ] Set up analytics (Google Analytics, Plausible, etc.)
- [ ] Create admin user account
- [ ] Create test consultant account
- [ ] Test email notifications on production
- [ ] Verify Supabase RLS policies are working
- [ ] Check performance (Lighthouse score)
- [ ] Test SEO meta tags

## Phase 7: Final Checks 🔍

- [ ] All "Lovable" references removed
- [ ] All branding shows "Mannava Consultancy"
- [ ] Logo displays correctly everywhere
- [ ] Favicon shows in browser tab
- [ ] All images load properly
- [ ] No console errors
- [ ] No broken links
- [ ] Forms submit correctly
- [ ] Payments work end-to-end
- [ ] Chat messages save to database
- [ ] Documents upload successfully
- [ ] Email notifications send

## Phase 8: Documentation 📚

- [ ] Update README with production URL
- [ ] Document any custom configurations
- [ ] Create user guide (optional)
- [ ] Create admin guide (optional)
- [ ] Document API endpoints (if any)
- [ ] Create backup procedures
- [ ] Document deployment process

## Phase 9: Monitoring & Maintenance 🔧

- [ ] Set up uptime monitoring
- [ ] Configure backup schedule
- [ ] Set up database backups
- [ ] Monitor error logs
- [ ] Monitor performance metrics
- [ ] Plan for updates and maintenance

## Emergency Contacts 📞

**Supabase Support:** https://supabase.com/support
**Vercel Support:** https://vercel.com/support
**Netlify Support:** https://www.netlify.com/support

## Notes Section 📝

Use this space to track any issues or custom configurations:

```
Date: ___________
Issue: ___________________________________________
Solution: ________________________________________

Date: ___________
Issue: ___________________________________________
Solution: ________________________________________

Date: ___________
Issue: ___________________________________________
Solution: ________________________________________
```

---

## ✨ Completion Status

**Overall Progress:** _____ %

**Deployment Date:** ___________

**Production URL:** ___________

**Deployed By:** ___________

---

**🎉 Congratulations on deploying Mannava Consultancy!**

Your professional visa and immigration consultancy platform is now live and ready to help clients achieve their global dreams.
