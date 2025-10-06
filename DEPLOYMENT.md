# Deployment Guide - Komsan AI Workflow Marketplace

This guide will help you deploy the Komsan AI Workflow Marketplace to Vercel with Supabase.

## Prerequisites

- GitHub account
- Vercel account
- Supabase account
- (Optional) n8n instance

## Step 1: Set Up Supabase

### 1.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose your organization
4. Enter project details:
   - Name: "Komsan AI Workflow"
   - Database Password: (strong password)
   - Region: (closest to your users)

### 1.2 Set Up Database

1. Wait for project to be ready
2. Go to **SQL Editor**
3. Click "New Query"
4. Copy and paste the entire contents of `database-schema.sql`
5. Click "Run" to execute

### 1.3 Configure Authentication

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates (optional):
   - Confirmation email
   - Password recovery
   - Magic link

### 1.4 Get API Credentials

1. Go to **Project Settings** → **API**
2. Copy the following:
   - Project URL
   - `anon` `public` key
   - `service_role` `secret` key (keep this secure!)

## Step 2: Configure Environment Variables

Create a `.env.local` file (for local development):

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
N8N_WEBHOOK_BASE_URL=https://your-n8n-instance.com/webhook
```

## Step 3: Test Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Test production build
npm start
```

Visit `http://localhost:3000` and test:
- Sign up / Login
- Dashboard access
- Workflow execution
- Execution history

## Step 4: Deploy to Vercel

### 4.1 Push to GitHub

```bash
git add .
git commit -m "Initial commit: Komsan AI Workflow Marketplace"
git branch -M main
git remote add origin https://github.com/your-username/your-repo.git
git push -u origin main
```

### 4.2 Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)

### 4.3 Add Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
N8N_WEBHOOK_BASE_URL=https://your-n8n-instance.com/webhook
```

**Important**: Add these to all environments (Production, Preview, Development)

### 4.4 Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Visit your deployment URL

## Step 5: Configure Supabase for Production

### 5.1 Add Vercel URL to Supabase

1. In Supabase: **Authentication** → **URL Configuration**
2. Add your Vercel URL to **Site URL**: `https://your-app.vercel.app`
3. Add to **Redirect URLs**:
   - `https://your-app.vercel.app/**`
   - `http://localhost:3000/**` (for development)

### 5.2 Test Production Authentication

1. Visit your Vercel deployment
2. Try signing up with a new email
3. Check Supabase **Authentication** → **Users** to verify

## Step 6: (Optional) Set Up n8n Integration

### 6.1 Set Up n8n

If you have an n8n instance:

1. Create workflows in n8n
2. Add Webhook nodes
3. Get webhook URLs

### 6.2 Update Workflow Configuration

For each workflow in your database:

```sql
UPDATE workflows
SET webhook_id = 'your-actual-webhook-id'
WHERE id = 1;
```

### 6.3 Update Environment Variable

Update `N8N_WEBHOOK_BASE_URL` in Vercel with your actual n8n instance URL.

## Step 7: Custom Domain (Optional)

### 7.1 Add Domain in Vercel

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed

### 7.2 Update Supabase URLs

Add your custom domain to Supabase redirect URLs.

## Troubleshooting

### Authentication Issues

**Problem**: "Invalid login credentials"
**Solution**: 
- Check Supabase credentials in environment variables
- Verify email confirmation settings
- Check Supabase Auth logs

### Database Connection Issues

**Problem**: Can't fetch data
**Solution**:
- Verify Supabase URL and anon key
- Check Row Level Security (RLS) policies
- Review Supabase logs

### Build Failures

**Problem**: Build fails on Vercel
**Solution**:
- Check Node.js version (use 18+)
- Verify all dependencies in package.json
- Check build logs for specific errors

### Missing Environment Variables

**Problem**: App doesn't work in production
**Solution**:
- Verify all environment variables in Vercel
- Make sure `NEXT_PUBLIC_` prefix is used for client-side variables
- Redeploy after adding variables

## Monitoring

### Vercel Analytics

1. Enable Vercel Analytics in project settings
2. Monitor:
   - Page views
   - Performance metrics
   - Error rates

### Supabase Monitoring

1. Check **Database** → **Health** for database status
2. Monitor **Auth** → **Users** for user growth
3. Review **API** → **Logs** for errors

## Security Checklist

- [ ] Environment variables are properly set
- [ ] Service role key is never exposed to client
- [ ] RLS policies are enabled on all tables
- [ ] Authentication is required for protected routes
- [ ] CORS is properly configured
- [ ] Rate limiting is enabled (Vercel Edge)
- [ ] SSL/TLS is enabled (automatic with Vercel)

## Performance Optimization

### Already Implemented

- ✅ Server-side rendering
- ✅ Static generation where possible
- ✅ Image optimization
- ✅ Code splitting
- ✅ Tailwind CSS purging

### Additional Optimizations

1. **Enable Vercel Edge Functions** for faster API responses
2. **Add Caching** headers for static assets
3. **Implement Redis** for session storage (optional)
4. **Add CDN** for images and assets

## Backup Strategy

### Database Backups

Supabase automatically backs up your database:
- Daily backups (retained for 7 days on free tier)
- Point-in-time recovery (paid plans)

### Manual Backups

```bash
# Export database schema
pg_dump -h db.your-project.supabase.co -U postgres -s > backup-schema.sql

# Export data
pg_dump -h db.your-project.supabase.co -U postgres -a > backup-data.sql
```

## Scaling Considerations

As your application grows:

1. **Upgrade Supabase Plan** for more database resources
2. **Enable Vercel Pro** for better performance
3. **Add Database Indexes** for frequently queried fields
4. **Implement Caching** with Redis or Vercel KV
5. **Use CDN** for static assets
6. **Add Rate Limiting** to API routes

## Support

For deployment issues:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Supabase: [supabase.com/support](https://supabase.com/support)
- n8n: [community.n8n.io](https://community.n8n.io)

---

**Congratulations!** Your Komsan AI Workflow Marketplace is now live! 🎉
