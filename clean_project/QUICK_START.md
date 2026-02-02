# 🚀 Quick Start Guide - Mannava Consultancy

## Immediate Next Steps

### 1. Fix Permission Issues (If Needed)

If you encounter permission errors when running `npm install`, run:

```bash
sudo chown -R $(whoami) "/Users/mac/Downloads/MANNAVA APPS/mannavaconsultancy"
```

### 2. Install Dependencies

```bash
cd "/Users/mac/Downloads/MANNAVA APPS/mannavaconsultancy"
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see your application.

### 4. Set Up Database (Production)

```bash
# Install Supabase CLI if not already installed
npm install -g supabase

# Link to your Supabase project
supabase link --project-ref xjqkvuzcbyzxmqmzgiqc

# Push migrations
supabase db push
```

### 5. Deploy Edge Functions

```bash
# Deploy email notification function
supabase functions deploy send-notification-email

# Set Resend API key (get from resend.com)
supabase secrets set RESEND_API_KEY=your_resend_api_key
```

### 6. Test the Application

#### Test Authentication
1. Go to `/register` and create a test account
2. Check email for verification (if email is configured)
3. Login at `/login`
4. Access `/dashboard`

#### Test Document Upload
1. Login to your account
2. Go to `/apply`
3. Upload test documents (PDF, JPG, PNG)
4. Verify files appear in Supabase Storage

#### Test Live Chat
1. Click the chat icon in bottom-right corner
2. Send a test message
3. Check Supabase database for chat_messages

#### Test Eligibility Calculator
1. Go to any visa service page
2. Fill out the eligibility calculator
3. Check the score and recommendations

#### Test UPI Payment
1. Go to `/payment`
2. Enter amount and scan QR code
3. Test transaction ID submission

### 7. Build for Production

```bash
# Run the deployment script
./deploy.sh

# Or manually:
npm run build
npm run preview  # Test the production build locally
```

### 8. Deploy to Hosting

#### Option A: Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

#### Option B: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod

# Set environment variables in Netlify dashboard
```

## 🔍 What's New

### ✅ Completed Features

1. **Rebranding**
   - All "Lovable" references removed
   - Updated to "Mannava Consultancy" throughout
   - New professional logo and favicon

2. **Security**
   - Content Security Policy headers
   - XSS protection
   - Secure file uploads

3. **Live Chat**
   - Real-time messaging
   - Chat history
   - Support team integration

4. **Document Upload**
   - Drag-and-drop interface
   - File validation
   - Supabase Storage integration

5. **Visa Eligibility Calculator**
   - Points-based system
   - Country-specific calculations
   - Personalized recommendations

6. **Email Notifications**
   - Status change alerts
   - Professional templates
   - Edge function integration

7. **UI Enhancements**
   - 3D hero section
   - Smooth animations
   - Lazy loading images

## 🐛 Known Issues & Solutions

### Issue: npm install permission error
**Solution:**
```bash
sudo chown -R $(whoami) .
npm install
```

### Issue: Supabase connection error
**Solution:**
- Check `.env` file has correct credentials
- Verify Supabase project is active
- Check network connection

### Issue: Images not loading
**Solution:**
- Run `npm run dev` to ensure dev server is running
- Check that image files exist in `/src/assets/`
- Clear browser cache

## 📱 Testing Checklist

- [ ] Registration works
- [ ] Login works
- [ ] Password reset works
- [ ] Dashboard loads
- [ ] Document upload works
- [ ] Live chat sends messages
- [ ] Eligibility calculator shows results
- [ ] UPI payment QR code generates
- [ ] Email notifications send (if configured)
- [ ] Mobile responsive design works
- [ ] Dark mode toggles correctly

## 🔐 Environment Variables

Make sure these are set in your `.env` file:

```env
VITE_SUPABASE_PROJECT_ID=xjqkvuzcbyzxmqmzgiqc
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_SUPABASE_URL=https://xjqkvuzcbyzxmqmzgiqc.supabase.co
```

## 📞 Support

If you encounter any issues:

1. Check the `IMPLEMENTATION_SUMMARY.md` for details
2. Review the `README.md` for full documentation
3. Check Supabase dashboard for database/storage issues
4. Review browser console for errors

## 🎯 Production Deployment Checklist

Before deploying to production:

- [ ] All tests pass
- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Edge functions deployed
- [ ] Build completes without errors
- [ ] Preview build tested locally
- [ ] SSL certificate configured
- [ ] Custom domain set up
- [ ] Analytics configured (optional)
- [ ] Error monitoring set up (optional)

## 🚀 Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Run linter

# Deployment
./deploy.sh             # Run deployment script

# Supabase
supabase db push        # Push migrations
supabase functions deploy send-notification-email
supabase secrets set RESEND_API_KEY=your_key
```

---

**Ready to launch!** 🎉

Your Mannava Consultancy application is production-ready with all requested features implemented.
