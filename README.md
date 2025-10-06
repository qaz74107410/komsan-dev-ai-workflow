# Komsan AI Workflow Marketplace

A modern web application for purchasing and using n8n AI workflows. Built with Next.js 14, Supabase, and Tailwind CSS.

![Komsan AI Workflow Marketplace](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## 🚀 Features

### Core Functionality
- **🏠 Homepage/Landing Page**
  - Beautiful hero section with call-to-action
  - Workflow showcase with grid layout
  - Search functionality for workflows
  - About section explaining n8n workflows

- **🔐 Authentication System**
  - Email/password authentication with Supabase
  - Secure sign up and login pages
  - Protected routes with middleware
  - Session management

- **📊 User Dashboard**
  - Credits usage tracking with visual progress bar
  - Purchased workflows showcase
  - Execution history (last 20 runs)
  - Statistics and insights
  - Favorite workflows management

- **⚙️ Workflow Execution**
  - Dynamic forms based on workflow requirements
  - Real-time status updates (Queued → Processing → Completed/Failed)
  - File upload support
  - Results display with formatted output
  - Execution history saved automatically
  - Credits management

- **📝 Execution History**
  - Detailed execution records
  - View inputs and outputs
  - Re-run with same parameters
  - Export results (copy/download)
  - Filter by status and workflow

### Technical Features
- **Modern Stack**: Next.js 14 App Router, TypeScript, Tailwind CSS
- **Database**: Supabase for authentication and data storage
- **Webhook Integration**: n8n webhook support (configurable)
- **Responsive Design**: Mobile-first, works on all devices
- **Real-time Updates**: Live status tracking during workflow execution
- **Secure**: Protected routes, server-side authentication
- **Vercel Ready**: Optimized for Vercel deployment

## 📋 Prerequisites

- Node.js 18+ and npm
- Supabase account
- (Optional) n8n instance for real webhook integration

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd komsan-ai-workflow-marketplace
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Project Settings → API to get your credentials
3. Go to SQL Editor and run the contents of `database-schema.sql`

### 4. Configure environment variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Optional: N8N Webhook Configuration
N8N_WEBHOOK_BASE_URL=https://your-n8n-domain.com/webhook
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🗄️ Database Schema

The application uses the following main tables:

- **users**: User accounts, credits, and authentication
- **workflows**: Available workflows with pricing and form schemas
- **purchases**: User-workflow purchase relationships
- **favorites**: User's favorite workflows
- **execution_history**: Complete history of workflow executions

See `database-schema.sql` for the complete schema.

## 📦 Project Structure

```
├── app/                          # Next.js App Router pages
│   ├── api/                      # API routes
│   │   └── execute-workflow/     # Workflow execution endpoint
│   ├── dashboard/                # User dashboard
│   ├── executions/[id]/          # Execution detail pages
│   ├── login/                    # Login page
│   ├── signup/                   # Sign up page
│   ├── workflows/[id]/           # Individual workflow pages
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── AuthProvider.tsx          # Authentication context
│   ├── DashboardContent.tsx      # Dashboard UI
│   ├── ExecutionDetailContent.tsx
│   ├── ExecutionHistoryItem.tsx
│   ├── Navigation.tsx            # Top navigation bar
│   ├── PurchasedWorkflowCard.tsx
│   ├── SearchBar.tsx
│   ├── WorkflowCard.tsx
│   ├── WorkflowForm.tsx          # Dynamic form generator
│   └── WorkflowPageContent.tsx
├── lib/                          # Utility libraries
│   ├── supabase/                 # Supabase client setup
│   ├── auth.ts                   # Auth utilities
│   ├── date-utils.ts             # Date formatting
│   └── types.ts                  # TypeScript types
├── database-schema.sql           # Database schema
├── middleware.ts                 # Auth middleware
└── README.md                     # This file
```

## 🎨 Sample Workflows

The application includes 4 pre-configured workflows:

1. **Content Generator** ($9.99)
   - AI-powered blog content generation
   - Inputs: topic, keywords, tone, word count

2. **Image Analyzer** ($14.99)
   - AI image analysis and object detection
   - Inputs: image upload, analysis type

3. **Data Processor** ($19.99)
   - CSV data processing and insights
   - Inputs: CSV file, analysis parameters

4. **Email Automation** ($12.99)
   - Bulk email sending with templates
   - Inputs: recipient list, template, subject, schedule

## 🔧 Configuration

### Adding New Workflows

To add a new workflow, insert into the `workflows` table:

```sql
INSERT INTO workflows (name, description, price, webhook_id, category, features, form_schema, icon)
VALUES (
  'Your Workflow Name',
  'Description',
  29.99,
  'your-webhook-id',
  'Category',
  '["Feature 1", "Feature 2"]',
  '{"fields": [{"name": "field1", "type": "text", "label": "Field 1", "required": true}]}',
  'IconName'
);
```

### Connecting to n8n

1. Set up your n8n instance
2. Create a webhook node in your workflow
3. Configure the webhook URL in `.env.local`
4. Update the `webhook_id` in the database to match your n8n workflow

The API route at `/api/execute-workflow/route.ts` handles webhook calls. Modify the `generateMockResult` function for custom response handling in production.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

The application is optimized for Vercel's platform with:
- Server-side rendering
- API routes
- Edge middleware
- Automatic optimization

## 🔐 Authentication

The app uses Supabase Auth with custom user profiles:
- Email/password authentication
- Server-side session validation
- Protected API routes
- Automatic session refresh

## 💳 Credits System

- New users get 20 free credits
- Each workflow execution uses 1 credit
- Credits reset monthly
- Upgrade options (placeholder implementation)

## 🧪 Development

### Running Tests

```bash
npm run lint
```

### Building for Production

```bash
npm run build
npm start
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 User Flow

1. User signs up / logs in
2. Browses available workflows on homepage
3. Purchases a workflow (demo - no actual payment)
4. Accesses workflow from dashboard
5. Fills form and submits (1 credit used)
6. Views real-time processing status
7. Sees results and execution history
8. Can re-run or view past executions anytime

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Database and Auth by [Supabase](https://supabase.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📞 Support

For support, please contact support@komsan.dev or open an issue in the repository.

---

**Note**: This is a demonstration application. The payment processing and actual n8n webhook integration are placeholder implementations. For production use, integrate with a real payment provider (Stripe, PayPal) and configure actual n8n webhooks.
