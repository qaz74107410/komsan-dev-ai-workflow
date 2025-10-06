'use client'

import { ExecutionHistory } from '@/lib/types'
import { CheckCircle, XCircle, Loader, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { format } from '@/lib/date-utils'

interface ExecutionHistoryItemProps {
  execution: ExecutionHistory
}

export default function ExecutionHistoryItem({ execution }: ExecutionHistoryItemProps) {
  const getStatusBadge = () => {
    switch (execution.status) {
      case 'success':
        return (
          <span className="badge-success flex items-center">
            <CheckCircle className="h-4 w-4 mr-1" />
            Success
          </span>
        )
      case 'failed':
        return (
          <span className="badge-error flex items-center">
            <XCircle className="h-4 w-4 mr-1" />
            Failed
          </span>
        )
      case 'processing':
        return (
          <span className="badge-processing flex items-center">
            <Loader className="h-4 w-4 mr-1 animate-spin" />
            Processing
          </span>
        )
      case 'queued':
        return (
          <span className="badge-queued flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            Queued
          </span>
        )
      default:
        return null
    }
  }

  const getInputPreview = () => {
    const inputs = execution.inputs
    const keys = Object.keys(inputs)
    if (keys.length === 0) return 'No inputs'
    
    const firstKey = keys[0]
    const value = inputs[firstKey]
    const preview = typeof value === 'string' ? value : JSON.stringify(value)
    return preview.length > 50 ? preview.substring(0, 50) + '...' : preview
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {execution.workflow_name}
          </h3>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              {format(new Date(execution.created_at), 'MMM d, h:mm a')}
            </div>
            {execution.execution_time && (
              <span className="text-gray-400">•</span>
            )}
            {execution.execution_time && (
              <span>{execution.execution_time}</span>
            )}
          </div>
        </div>
        {getStatusBadge()}
      </div>

      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-1">Input:</p>
        <p className="text-sm text-gray-800 bg-gray-50 px-3 py-2 rounded">
          {getInputPreview()}
        </p>
      </div>

      {execution.error_message && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded px-3 py-2">
          <p className="text-sm text-red-800">{execution.error_message}</p>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <span className="text-xs text-gray-500">ID: {execution.execution_id.substring(0, 8)}...</span>
        <Link
          href={`/executions/${execution.id}`}
          className="text-primary-600 hover:text-primary-700 font-semibold text-sm flex items-center"
        >
          View Details
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
