'use client'

import { User, ExecutionHistory } from '@/lib/types'
import { 
  CreditCard, 
  Zap, 
  Clock, 
  CheckCircle, 
  XCircle, 
  ArrowRight,
  Star,
  TrendingUp,
  Calendar
} from 'lucide-react'
import Link from 'next/link'
import { format } from 'date-fns'
import ExecutionHistoryItem from './ExecutionHistoryItem'
import PurchasedWorkflowCard from './PurchasedWorkflowCard'

interface DashboardContentProps {
  user: User
  purchases: any[]
  executions: ExecutionHistory[]
  favoriteIds: number[]
}

export default function DashboardContent({ 
  user, 
  purchases, 
  executions,
  favoriteIds 
}: DashboardContentProps) {
  const creditsRemaining = user.credits_total - user.credits_used
  const creditsPercentage = (creditsRemaining / user.credits_total) * 100

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600'
      case 'failed':
        return 'text-red-600'
      case 'processing':
        return 'text-yellow-600'
      default:
        return 'text-blue-600'
    }
  }

  const recentExecutions = executions?.slice(0, 10) || []
  const successCount = executions?.filter(e => e.status === 'success').length || 0
  const failedCount = executions?.filter(e => e.status === 'failed').length || 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600">
          Here's an overview of your AI workflow activity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Credits Card */}
        <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Usage Credits</h3>
            <CreditCard className="h-6 w-6 opacity-80" />
          </div>
          <div className="mb-4">
            <div className="flex items-baseline">
              <span className="text-4xl font-bold">{creditsRemaining}</span>
              <span className="text-xl ml-2 opacity-80">/ {user.credits_total}</span>
            </div>
            <p className="text-sm opacity-80 mt-1">runs remaining this month</p>
          </div>
          <div className="bg-white/20 rounded-full h-2 mb-4">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-300"
              style={{ width: `${creditsPercentage}%` }}
            ></div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="opacity-80">
              Resets: {format(new Date(user.credits_reset_date), 'MMM d, yyyy')}
            </span>
            <button className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded transition-colors">
              Upgrade
            </button>
          </div>
        </div>

        {/* Workflows Card */}
        <div className="card bg-gradient-to-br from-secondary-500 to-secondary-600 text-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">My Workflows</h3>
            <Zap className="h-6 w-6 opacity-80" />
          </div>
          <div className="mb-4">
            <div className="text-4xl font-bold">{purchases?.length || 0}</div>
            <p className="text-sm opacity-80 mt-1">purchased workflows</p>
          </div>
          <Link 
            href="#my-workflows"
            className="inline-flex items-center text-sm bg-white/20 hover:bg-white/30 px-3 py-2 rounded transition-colors"
          >
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        {/* Executions Card */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Total Executions</h3>
            <TrendingUp className="h-6 w-6 text-gray-600" />
          </div>
          <div className="mb-4">
            <div className="text-4xl font-bold text-gray-900">{executions?.length || 0}</div>
            <p className="text-sm text-gray-600 mt-1">workflow runs</p>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-green-600">
              <CheckCircle className="h-4 w-4 mr-1" />
              {successCount} success
            </div>
            <div className="flex items-center text-red-600">
              <XCircle className="h-4 w-4 mr-1" />
              {failedCount} failed
            </div>
          </div>
        </div>
      </div>

      {/* My Workflows Section */}
      <div id="my-workflows" className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Workflows</h2>
          <Link 
            href="/#workflows"
            className="text-primary-600 hover:text-primary-700 font-semibold flex items-center"
          >
            Browse More
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>

        {purchases && purchases.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchases.map((purchase) => (
              <PurchasedWorkflowCard
                key={purchase.id}
                purchase={purchase}
                isFavorite={favoriteIds.includes(purchase.workflow_id)}
                userId={user.id}
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Zap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Workflows Yet
            </h3>
            <p className="text-gray-600 mb-4">
              Purchase your first workflow to get started with automation
            </p>
            <Link href="/#workflows" className="btn-primary inline-block">
              Browse Workflows
            </Link>
          </div>
        )}
      </div>

      {/* Execution History Section */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Recent Executions</h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock className="h-4 w-4" />
            <span>Last 10 runs</span>
          </div>
        </div>

        {recentExecutions && recentExecutions.length > 0 ? (
          <div className="space-y-4">
            {recentExecutions.map((execution) => (
              <ExecutionHistoryItem
                key={execution.id}
                execution={execution}
              />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Execution History
            </h3>
            <p className="text-gray-600">
              Your workflow execution history will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
