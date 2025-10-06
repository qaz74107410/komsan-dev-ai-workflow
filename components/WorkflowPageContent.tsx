'use client'

import { Workflow, User, ExecutionHistory } from '@/lib/types'
import { useState } from 'react'
import { 
  Star, 
  ArrowLeft, 
  ShoppingCart, 
  Play, 
  Loader, 
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import * as Icons from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './AuthProvider'
import WorkflowForm from './WorkflowForm'

interface WorkflowPageContentProps {
  workflow: Workflow
  user: User
  isPurchased: boolean
  isFavorite: boolean
  recentExecutions: ExecutionHistory[]
}

export default function WorkflowPageContent({ 
  workflow, 
  user,
  isPurchased: initialIsPurchased,
  isFavorite: initialIsFavorite,
  recentExecutions: initialRecentExecutions
}: WorkflowPageContentProps) {
  const [isPurchased, setIsPurchased] = useState(initialIsPurchased)
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)
  const [purchasing, setPurchasing] = useState(false)
  const [recentExecutions, setRecentExecutions] = useState(initialRecentExecutions)
  const { refreshUser } = useAuth()
  const supabase = createClient()

  const IconComponent = (Icons as any)[workflow.icon] || Icons.Workflow
  const creditsRemaining = user.credits_total - user.credits_used

  const handlePurchase = async () => {
    setPurchasing(true)
    
    // Simulate purchase (in production, this would involve payment processing)
    const { error } = await supabase
      .from('purchases')
      .insert([{
        user_id: user.id,
        workflow_id: workflow.id
      }])

    if (!error) {
      setIsPurchased(true)
    }
    
    setPurchasing(false)
  }

  const toggleFavorite = async () => {
    if (!isPurchased) return

    if (isFavorite) {
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('workflow_id', workflow.id)
      
      setIsFavorite(false)
    } else {
      await supabase
        .from('favorites')
        .insert([{
          user_id: user.id,
          workflow_id: workflow.id
        }])
      
      setIsFavorite(true)
    }
  }

  const onExecutionComplete = async (newExecution: ExecutionHistory) => {
    // Refresh user data to update credits
    await refreshUser()
    
    // Add to recent executions
    setRecentExecutions([newExecution, ...recentExecutions.slice(0, 2)])
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link 
        href="/dashboard"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Workflow Header */}
          <div className="card mb-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4">
                <div className="p-4 bg-primary-100 text-primary-600 rounded-lg">
                  <IconComponent className="h-10 w-10" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {workflow.name}
                  </h1>
                  <span className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-medium">
                    {workflow.category}
                  </span>
                </div>
              </div>
              
              {isPurchased && (
                <button
                  onClick={toggleFavorite}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorite 
                      ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  <Star className={`h-6 w-6 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
              )}
            </div>

            <p className="text-gray-700 mb-6">
              {workflow.description}
            </p>

            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">Key Features:</h3>
              <ul className="space-y-2">
                {workflow.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Purchase or Use Section */}
          {!isPurchased ? (
            <div className="card bg-gradient-to-br from-primary-50 to-secondary-50 border-2 border-primary-200">
              <div className="text-center py-8">
                <ShoppingCart className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Purchase This Workflow
                </h2>
                <p className="text-gray-700 mb-6">
                  Get lifetime access to this workflow with unlimited usage
                </p>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">
                    ${workflow.price}
                  </span>
                  <span className="text-gray-600 text-lg ml-2">one-time payment</span>
                </div>
                <button
                  onClick={handlePurchase}
                  disabled={purchasing}
                  className="btn-primary text-lg px-8 py-3 disabled:opacity-50"
                >
                  {purchasing ? 'Processing...' : 'Purchase Now'}
                </button>
                <p className="text-sm text-gray-600 mt-4">
                  Note: This is a demo. No actual payment will be processed.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Workflow Form */}
              <WorkflowForm
                workflow={workflow}
                user={user}
                creditsRemaining={creditsRemaining}
                onExecutionComplete={onExecutionComplete}
              />

              {/* Recent Executions */}
              {recentExecutions.length > 0 && (
                <div className="card mt-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Recent Runs
                  </h2>
                  <div className="space-y-3">
                    {recentExecutions.map((execution) => (
                      <Link
                        key={execution.id}
                        href={`/executions/${execution.id}`}
                        className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {execution.status === 'success' && (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            )}
                            {execution.status === 'failed' && (
                              <XCircle className="h-5 w-5 text-red-600" />
                            )}
                            {execution.status === 'processing' && (
                              <Loader className="h-5 w-5 text-yellow-600 animate-spin" />
                            )}
                            <span className="text-sm text-gray-600">
                              {new Date(execution.created_at).toLocaleString()}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {execution.execution_time || 'N/A'}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          {/* Credits Warning */}
          {isPurchased && creditsRemaining === 0 && (
            <div className="card bg-red-50 border-2 border-red-200 mb-6">
              <AlertCircle className="h-8 w-8 text-red-600 mb-2" />
              <h3 className="font-bold text-red-900 mb-2">No Credits Remaining</h3>
              <p className="text-sm text-red-800 mb-4">
                You've used all your monthly credits. Upgrade to continue using workflows.
              </p>
              <button className="btn-primary w-full bg-red-600 hover:bg-red-700">
                Upgrade Plan
              </button>
            </div>
          )}

          {/* Credits Display */}
          {isPurchased && creditsRemaining > 0 && (
            <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white mb-6">
              <h3 className="font-semibold mb-2">Available Credits</h3>
              <div className="text-3xl font-bold mb-2">
                {creditsRemaining} / {user.credits_total}
              </div>
              <p className="text-sm opacity-80">runs remaining</p>
            </div>
          )}

          {/* Info Card */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-4">How It Works</h3>
            <ol className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                  1
                </span>
                <span>Fill in the required form fields</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                  2
                </span>
                <span>Submit to execute the workflow</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                  3
                </span>
                <span>View results in real-time</span>
              </li>
              <li className="flex items-start">
                <span className="bg-primary-100 text-primary-600 rounded-full w-6 h-6 flex items-center justify-center font-bold mr-3 flex-shrink-0">
                  4
                </span>
                <span>Access execution history anytime</span>
              </li>
            </ol>
          </div>

          {/* Support Card */}
          <div className="card mt-6 bg-gray-50">
            <h3 className="font-bold text-gray-900 mb-2">Need Help?</h3>
            <p className="text-sm text-gray-700 mb-4">
              Having trouble with this workflow? Our support team is here to help.
            </p>
            <button className="btn-outline w-full text-sm">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
