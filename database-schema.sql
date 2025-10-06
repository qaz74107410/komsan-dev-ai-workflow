-- Komsan AI Workflow Marketplace Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password_hash TEXT NOT NULL,
  credits_used INTEGER DEFAULT 0,
  credits_total INTEGER DEFAULT 20,
  credits_reset_date DATE DEFAULT (CURRENT_DATE + INTERVAL '1 month'),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Workflows table
CREATE TABLE workflows (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  webhook_id VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  features JSONB DEFAULT '[]'::jsonb,
  form_schema JSONB NOT NULL,
  icon VARCHAR(50) DEFAULT 'Workflow',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- User purchases table
CREATE TABLE purchases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  workflow_id INTEGER REFERENCES workflows(id) ON DELETE CASCADE,
  purchased_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, workflow_id)
);

-- User favorites table
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  workflow_id INTEGER REFERENCES workflows(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, workflow_id)
);

-- Execution history table
CREATE TABLE execution_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  execution_id VARCHAR(255) UNIQUE NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  workflow_id INTEGER REFERENCES workflows(id) ON DELETE SET NULL,
  workflow_name VARCHAR(255) NOT NULL,
  status VARCHAR(50) DEFAULT 'processing',
  inputs JSONB NOT NULL,
  result JSONB,
  execution_time VARCHAR(50),
  error_message TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for better query performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_purchases_user_id ON purchases(user_id);
CREATE INDEX idx_purchases_workflow_id ON purchases(workflow_id);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_execution_history_user_id ON execution_history(user_id);
CREATE INDEX idx_execution_history_workflow_id ON execution_history(workflow_id);
CREATE INDEX idx_execution_history_created_at ON execution_history(created_at DESC);

-- Insert sample workflows
INSERT INTO workflows (name, description, price, webhook_id, category, features, form_schema, icon) VALUES
(
  'Content Generator',
  'Generate high-quality blog content from keywords using AI. Perfect for content marketers and bloggers.',
  9.99,
  'content-generator',
  'Content Creation',
  '["AI-powered writing", "Multiple tones available", "Customizable word count", "SEO optimized"]',
  '{
    "fields": [
      {"name": "topic", "type": "text", "label": "Topic", "required": true, "placeholder": "Enter your topic"},
      {"name": "keywords", "type": "textarea", "label": "Keywords", "required": true, "placeholder": "Enter keywords (comma separated)"},
      {"name": "tone", "type": "select", "label": "Tone", "required": true, "options": ["Professional", "Casual", "Friendly", "Formal"]},
      {"name": "wordCount", "type": "number", "label": "Word Count", "required": true, "placeholder": "500"}
    ]
  }',
  'FileText'
),
(
  'Image Analyzer',
  'Analyze uploaded images with AI to extract insights, detect objects, and generate descriptions.',
  14.99,
  'image-analyzer',
  'AI Analysis',
  '["Object detection", "Scene understanding", "AI-generated descriptions", "Multiple analysis types"]',
  '{
    "fields": [
      {"name": "image", "type": "file", "label": "Upload Image", "required": true, "accept": "image/*"},
      {"name": "analysisType", "type": "select", "label": "Analysis Type", "required": true, "options": ["Object Detection", "Scene Analysis", "Text Extraction", "Full Analysis"]}
    ]
  }',
  'Image'
),
(
  'Data Processor',
  'Process and analyze CSV data to generate insights, charts, and actionable recommendations.',
  19.99,
  'data-processor',
  'Data Analysis',
  '["CSV processing", "Statistical analysis", "Data visualization", "Automated insights"]',
  '{
    "fields": [
      {"name": "csvFile", "type": "file", "label": "Upload CSV File", "required": true, "accept": ".csv"},
      {"name": "analysisParams", "type": "textarea", "label": "Analysis Parameters", "required": false, "placeholder": "Describe what insights you want to extract"}
    ]
  }',
  'Database'
),
(
  'Email Automation',
  'Automate your email workflows with intelligent scheduling and personalization.',
  12.99,
  'email-automation',
  'Automation',
  '["Bulk email sending", "Template customization", "Schedule management", "Personalization"]',
  '{
    "fields": [
      {"name": "recipientList", "type": "textarea", "label": "Recipient List", "required": true, "placeholder": "Enter email addresses (one per line)"},
      {"name": "template", "type": "textarea", "label": "Email Template", "required": true, "placeholder": "Enter your email template"},
      {"name": "subject", "type": "text", "label": "Subject", "required": true, "placeholder": "Email subject"},
      {"name": "schedule", "type": "select", "label": "Schedule", "required": true, "options": ["Send Now", "Schedule for Later"]}
    ]
  }',
  'Mail'
);

-- Create a demo user (password: demo123)
INSERT INTO users (email, name, password_hash, credits_used, credits_total) VALUES
('demo@example.com', 'Demo User', '$2a$10$5P8YqYqYqYqYqYqYqYqYqeu7rVZpCqF9YYqYqYqYqYqYqYqYqYqYq', 7, 20);

-- Note: The password hash above is a placeholder. In production, use bcrypt to generate proper hashes.
