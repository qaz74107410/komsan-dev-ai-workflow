'use client'

import { ExecutionHistory } from '@/lib/types'
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  Loader, 
  Clock,
  Copy,
  Download,
  RotateCw
} from 'lucide-react'
import Link from 'next/link'
import { format } from '@/lib/date-utils'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface ExecutionDetailContentProps {
  execution: ExecutionHistory
}

export default function ExecutionDetailContent({ execution }: ExecutionDetailContentProps) {
  const [copied, setCopied] = useState(false)
  const router = useRouter()

  const getStatusBadge = () => {
    switch (execution.status) {
      case 'success':
        return (
          <span className="badge-success flex items-center text-lg">
            <CheckCircle className="h-6 w-6 mr-2" />
            Success
          </span>
        )
      case 'failed':
        return (
          <span className="badge-error flex items-center text-lg">
            <XCircle className="h-6 w-6 mr-2" />
            Failed
          </span>
        )
      case 'processing':
        return (
          <span className="badge-processing flex items-center text-lg">
            <Loader className="h-6 w-6 mr-2 animate-spin" />
            Processing
          </span>
        )
      case 'queued':
        return (
          <span className="badge-queued flex items-center text-lg">
            <Clock className="h-6 w-6 mr-2" />
            Queued
          </span>
        )
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const downloadResults = () => {
    const dataStr = JSON.stringify(execution.result, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `execution-${execution.execution_id}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const reRunWorkflow = () => {
    router.push(`/workflows/${execution.workflow_id}`)
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link 
        href="/dashboard"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Dashboard
      </Link>

      {/* Header */}
      <div className="card mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {execution.workflow_name}
            </h1>
            <div className="flex items-center space-x-4 text-gray-600">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {format(new Date(execution.created_at), 'PPp')}
              </div>
              {execution.execution_time && (
                <>
                  <span>•</span>
                  <span>Duration: {execution.execution_time}</span>
                </>
              )}
            </div>
          </div>
          {getStatusBadge()}
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={reRunWorkflow}
            className="btn-primary flex items-center"
          >
            <RotateCw className="h-4 w-4 mr-2" />
            Re-run with Same Inputs
          </button>
          
          {execution.result && (
            <>
              <button
                onClick={() => copyToClipboard(JSON.stringify(execution.result, null, 2))}
                className="btn-outline flex items-center"
              >
                <Copy className="h-4 w-4 mr-2" />
                {copied ? 'Copied!' : 'Copy Results'}
              </button>
              
              <button
                onClick={downloadResults}
                className="btn-outline flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Inputs Section */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Input Parameters</h2>
          <div className="bg-gray-50 rounded-lg p-4">
            <pre className="text-sm text-gray-800 whitespace-pre-wrap overflow-auto max-h-96">
              {JSON.stringify(execution.inputs, null, 2)}
            </pre>
          </div>
        </div>

        {/* Results Section */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {execution.status === 'success' ? 'Results' : 'Output'}
          </h2>
          
          {execution.status === 'success' && execution.result ? (
            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <pre className="text-sm text-gray-800 whitespace-pre-wrap overflow-auto max-h-96">
                {JSON.stringify(execution.result, null, 2)}
              </pre>
            </div>
          ) : execution.status === 'failed' && execution.error_message ? (
            <div className="bg-red-50 rounded-lg p-4 border border-red-200">
              <p className="text-sm text-red-800">{execution.error_message}</p>
            </div>
          ) : execution.status === 'processing' ? (
            <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 text-center">
              <Loader className="h-8 w-8 text-yellow-600 animate-spin mx-auto mb-2" />
              <p className="text-sm text-yellow-800">Workflow is still processing...</p>
            </div>
          ) : (
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200 text-center">
              <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-blue-800">Workflow is queued for execution...</p>
            </div>
          )}
        </div>
      </div>

      {/* Metadata Section */}
      <div className="card mt-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Execution Metadata</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Execution ID:</span>
            <p className="font-mono text-gray-900 mt-1">{execution.execution_id}</p>
          </div>
          <div>
            <span className="text-gray-600">Workflow ID:</span>
            <p className="font-mono text-gray-900 mt-1">{execution.workflow_id}</p>
          </div>
          <div>
            <span className="text-gray-600">Started At:</span>
            <p className="text-gray-900 mt-1">
              {format(new Date(execution.created_at), 'PPp')}
            </p>
          </div>
          {execution.updated_at !== execution.created_at && (
            <div>
              <span className="text-gray-600">Completed At:</span>
              <p className="text-gray-900 mt-1">
                {format(new Date(execution.updated_at), 'PPp')}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
