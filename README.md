# Komsan dev AI Workflow

A modern web application marketplace for purchasing and using n8n AI workflows. Built with Next.js, Tailwind CSS, and integrated with a database for production use.

## 🚀 Features

- **Workflow Marketplace**: Browse and purchase AI-powered workflows
- **User Authentication**: Secure login and signup system
- **Usage Credits System**: Track and manage workflow execution credits
- **Execution History**: View past workflow runs and results
- **Real-time Status**: Live updates on workflow processing
- **Favorites**: Mark frequently used workflows for quick access
- **Responsive Design**: Works seamlessly on desktop and mobile
- **n8n Integration**: Direct webhook integration with your n8n server

## 🛠️ Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase / PostgreSQL
- **Authentication**: Next-Auth or Supabase Auth
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A database (Supabase account or PostgreSQL instance)
- An n8n server with webhook endpoints configured
- A Vercel account (for deployment)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/komsan-dev-ai-workflow.git
   cd komsan-dev-ai-workflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Database
   DATABASE_URL="your-database-connection-string"
   
   # Supabase (if using Supabase)
   NEXT_PUBLIC_SUPABASE_URL="your-supabase-url"
   NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
   SUPABASE_SERVICE_ROLE_KEY="your-service-role-key"
   
   # Authentication
   NEXTAUTH_SECRET="your-nextauth-secret"
   NEXTAUTH_URL="http://localhost:3000"
   
   # n8n Webhook Configuration
   N8N_WEBHOOK_BASE_URL="https://your-n8n-domain.com/webhook"
   
   # App Configuration
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Set up the database**
   
   Run the database migrations (SQL schema should be included in `/prisma` or `/supabase` folder):
   ```bash
   npm run db:push
   # or for Supabase
   npm run db:migrate
   ```

5. **Seed sample data** (optional)
   ```bash
   npm run db:seed
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📊 Database Schema

### Tables

**users**
- id (uuid, primary key)
- email (string, unique)
- name (string)
- password_hash (string)
- created_at (timestamp)

**workflows**
- id (integer, primary key)
- name (string)
- description (text)
- category (string)
- price (decimal)
- webhook_id (string)
- input_schema (json)
- created_at (timestamp)

**user_credits**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- total_credits (integer)
- used_credits (integer)
- reset_date (date)

**user_workflows**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- workflow_id (integer, foreign key)
- purchased_at (timestamp)
- is_favorite (boolean)

**execution_history**
- id (uuid, primary key)
- user_id (uuid, foreign key)
- workflow_id (integer, foreign key)
- status (enum: 'success', 'failed', 'processing')
- inputs (json)
- results (json)
- execution_time (string)
- created_at (timestamp)

## 🔌 n8n Webhook Configuration

### Webhook Format

Your n8n workflows should accept POST requests with the following payload:

```json
{
  "userId": "user-uuid",
  "email": "user@example.com",
  "executionId": "exec-uuid",
  "inputs": {
    // Dynamic based on workflow requirements
  }
}
```

### Expected Response Format

```json
{
  "status": "success", // or "failed"
  "result": {
    // Your workflow output data
  },
  "executionTime": "3.2s",
  "message": "Workflow completed successfully"
}
```

### Setting up n8n Webhooks

1. In your n8n workflow, add a **Webhook** node at the start
2. Set the webhook path to match your workflow ID (e.g., `/workflow/content-generator`)
3. Configure response to return the format above
4. Update `N8N_WEBHOOK_BASE_URL` in your `.env.local`

## 🚀 Deployment to Vercel

### Quick Deploy

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository

3. **Configure Environment Variables**
   
   Add all variables from `.env.local` in Vercel's project settings:
   - Database connection strings
   - n8n webhook URL
   - Authentication secrets

4. **Deploy**
   
   Vercel will automatically build and deploy your application.

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### Post-Deployment

1. Update `NEXTAUTH_URL` and `NEXT_PUBLIC_APP_URL` to your production domain
2. Configure your custom domain in Vercel settings
3. Test all webhook integrations with your production n8n instance

## 📝 Usage

### For End Users

1. **Sign up** for an account
2. **Browse workflows** on the homepage
3. **Purchase workflows** (initial setup uses mock purchases)
4. **Navigate to dashboard** to see your purchased workflows
5. **Click "Use Workflow"** to access the form
6. **Submit the form** and view results in real-time
7. **Check execution history** to review past runs

### For Administrators

- Manage workflows in the database
- Monitor user credits and usage
- Configure new n8n workflow integrations
- Adjust pricing and workflow details

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e
```

## 📦 Project Structure

```
komsan-dev-ai-workflow/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── dashboard/
│   ├── workflows/
│   │   └── [id]/
│   ├── history/
│   ├── api/
│   │   ├── auth/
│   │   ├── workflows/
│   │   └── webhook/
│   └── layout.tsx
├── components/
│   ├── ui/
│   ├── workflow-card.tsx
│   └── execution-history.tsx
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   └── utils.ts
├── public/
├── .env.local
├── next.config.js
├── tailwind.config.js
└── package.json
```

## 🔒 Security Considerations

- All API routes should validate authentication
- Sanitize user inputs before sending to n8n
- Use environment variables for sensitive data
- Implement rate limiting for webhook calls
- Validate webhook responses before storing

## 🐛 Troubleshooting

### Common Issues

**Database Connection Failed**
- Check your `DATABASE_URL` is correct
- Ensure database is accessible from your network
- Verify SSL settings if using cloud database

**Webhook Not Responding**
- Confirm n8n server is running and accessible
- Check webhook URL format
- Verify n8n workflow is active
- Check CORS settings if applicable

**Authentication Errors**
- Regenerate `NEXTAUTH_SECRET`
- Clear browser cookies and try again
- Check database user table for duplicate emails

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

**Komsan Dev**
- Website: [your-website.com](https://your-website.com)
- Email: your-email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [n8n](https://n8n.io/) - Workflow automation platform
- [Vercel](https://vercel.com/) - Deployment platform
- [Supabase](https://supabase.com/) - Backend as a Service

---

**Built with ❤️ by Komsan Dev**
