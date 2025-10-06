# Quick Setup Guide

This is a quick 5-minute setup guide to get the Komsan AI Workflow Marketplace running locally.

## Prerequisites

- Node.js 18 or higher
- npm or yarn
- A Supabase account (free tier works)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - **Name**: Komsan AI Workflow
   - **Database Password**: (choose a strong password)
   - **Region**: (closest to you)
4. Click "Create new project" and wait 2-3 minutes

### Set Up the Database

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click "+ New query"
3. Open the `database-schema.sql` file from this project
4. Copy the entire contents and paste into the SQL Editor
5. Click "Run" (or press Ctrl/Cmd + Enter)
6. You should see "Success. No rows returned" - this is correct!

### Get Your API Keys

1. Go to **Project Settings** (gear icon in sidebar)
2. Click **API** in the left menu
3. You'll see:
   - **Project URL**: Copy this
   - **Project API keys**: 
     - Copy the `anon` `public` key
     - Copy the `service_role` `secret` key (keep this safe!)

## Step 3: Configure Environment Variables

Create a `.env.local` file in the root of the project:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
N8N_WEBHOOK_BASE_URL=https://demo-n8n.com/webhook
```

Replace the values with your actual Supabase credentials.

**Note**: The `N8N_WEBHOOK_BASE_URL` is optional for demo purposes. The app will work with mock data.

## Step 4: Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 5: Test the Application

### Create an Account

1. Click "Sign Up" in the navigation
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123456
3. Click "Create Account"

### Explore the Dashboard

1. You'll be redirected to the dashboard
2. You should see:
   - 20/20 credits available
   - 4 workflows in the marketplace

### Purchase and Use a Workflow

1. Click on any workflow card (e.g., "Content Generator")
2. Click "Purchase Now" (this is a demo - no payment required)
3. Fill in the form:
   - Topic: "AI in Healthcare"
   - Keywords: "artificial intelligence, healthcare, medicine"
   - Tone: "Professional"
   - Word Count: 500
4. Click "Execute Workflow"
5. Watch it process and see the results!

### Check Execution History

1. Go back to Dashboard
2. Scroll down to "Recent Executions"
3. Click "View Details" on any execution
4. See full input/output data
5. Try "Re-run with Same Inputs"

## Common Issues

### "Invalid login credentials"

**Cause**: Supabase not properly configured

**Solution**:
1. Double-check your `.env.local` file
2. Make sure you ran the database schema SQL
3. Verify the Supabase URL and keys are correct

### "No workflows available"

**Cause**: Database schema not loaded

**Solution**:
1. Go to Supabase SQL Editor
2. Run this query to check: `SELECT * FROM workflows;`
3. If empty, re-run the entire `database-schema.sql` file

### Build Errors

**Cause**: Missing dependencies or wrong Node version

**Solution**:
```bash
# Check Node version (should be 18+)
node --version

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Can't connect to Supabase

**Cause**: Network or configuration issue

**Solution**:
1. Check if Supabase project is "Active" (not paused)
2. Verify your internet connection
3. Try accessing Supabase dashboard directly
4. Check for any Supabase service status issues

## Next Steps

### Enable Authentication Emails

1. In Supabase, go to **Authentication** → **Email Templates**
2. Customize confirmation and password recovery emails
3. Add your domain to allowed redirect URLs

### Add Custom Workflows

1. Go to Supabase **Table Editor**
2. Open the `workflows` table
3. Click "Insert row"
4. Add your custom workflow configuration

### Deploy to Production

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## Development Tips

### Hot Reload

The dev server supports hot reload. Just save any file and see changes instantly.

### View Database

Use Supabase Table Editor to view/edit data:
- **Authentication** → **Users**: See all registered users
- **Table Editor** → **execution_history**: See all workflow runs
- **Table Editor** → **purchases**: See user purchases

### Check Logs

- **Browser Console**: For client-side errors
- **Terminal**: For server-side errors
- **Supabase Logs**: For database/auth errors

### Reset Database

If you need to start fresh:

```sql
-- In Supabase SQL Editor
TRUNCATE users, workflows, purchases, favorites, execution_history CASCADE;
-- Then re-run the INSERT statements from database-schema.sql
```

## Getting Help

- Check [README.md](README.md) for full documentation
- Review [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- Open an issue on GitHub for bugs
- Join our community for support

---

**You're all set!** 🚀 Enjoy building with Komsan AI Workflow Marketplace!
