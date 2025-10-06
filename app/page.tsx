import Link from 'next/link'
import { ArrowRight, Zap, Shield, TrendingUp, Search } from 'lucide-react'
import WorkflowCard from '@/components/WorkflowCard'
import { createClient } from '@/lib/supabase/server'
import { Workflow } from '@/lib/types'
import SearchBar from '@/components/SearchBar'

export default async function Home() {
  const supabase = createClient()
  
  const { data: workflows } = await supabase
    .from('workflows')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              AI Workflow Automation
              <br />
              <span className="text-primary-200">Made Simple</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Access powerful n8n AI workflows to automate your tasks. 
              No setup required, just select and run.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-primary-600 hover:bg-primary-50 font-bold py-3 px-8 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#workflows"
                className="bg-primary-700 hover:bg-primary-800 font-bold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Browse Workflows
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute top-64 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Komsan AI?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Powerful automation without the complexity
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Instant Access</h3>
              <p className="text-gray-600">
                Purchase once, use unlimited times. No installation or setup required.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 text-secondary-600 rounded-full mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Reliable</h3>
              <p className="text-gray-600">
                Enterprise-grade security with reliable execution tracking and history.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Usage Credits</h3>
              <p className="text-gray-600">
                Fair pricing with monthly credits. Track usage and upgrade anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About n8n Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              What are n8n Workflows?
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              n8n is a powerful workflow automation tool that connects different services and APIs. 
              Our marketplace provides pre-built, AI-powered workflows that you can use instantly.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Each workflow is professionally designed, tested, and optimized for real-world use cases. 
              Simply input your data, and let the automation handle the rest.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
                No Coding Required
              </span>
              <span className="bg-secondary-100 text-secondary-700 px-4 py-2 rounded-full text-sm font-medium">
                Instant Results
              </span>
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium">
                Professional Quality
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Workflows Section */}
      <section id="workflows" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available Workflows
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Choose from our collection of powerful AI workflows
            </p>
            <SearchBar />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workflows?.map((workflow) => (
              <WorkflowCard 
                key={workflow.id} 
                workflow={workflow as unknown as Workflow} 
              />
            ))}
          </div>

          {(!workflows || workflows.length === 0) && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No workflows available yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Automate Your Workflows?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join today and get 20 free credits to start automating
          </p>
          <Link
            href="/signup"
            className="bg-white text-primary-600 hover:bg-primary-50 font-bold py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center"
          >
            Create Free Account
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
