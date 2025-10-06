'use client'

import { Workflow, User, ExecutionHistory } from '@/lib/types'
import { useState } from 'react'
import { Loader, CheckCircle, XCircle, Clock, Send } from 'lucide-react'

interface WorkflowFormProps {
  workflow: Workflow
  user: User
  creditsRemaining: number
  onExecutionComplete: (execution: ExecutionHistory) => void
}

export default function WorkflowForm({ 
  workflow, 
  user, 
  creditsRemaining,
  onExecutionComplete 
}: WorkflowFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [status, setStatus] = useState<'idle' | 'queued' | 'processing' | 'success' | 'failed'>('idle')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string>('')
  const [executionTime, setExecutionTime] = useState<string>('')

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleFileChange = async (name: string, file: File | null) => {
    if (!file) {
      handleInputChange(name, null)
      return
    }

    // Convert file to base64 for demo purposes
    const reader = new FileReader()
    reader.onloadend = () => {
      handleInputChange(name, {
        filename: file.name,
        type: file.type,
        size: file.size,
        data: reader.result
      })
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (creditsRemaining <= 0) {
      setError('No credits remaining. Please upgrade your plan.')
      return
    }

    setStatus('queued')
    setError('')
    setResult(null)
    
    const startTime = Date.now()
    const executionId = `exec_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    try {
      // Simulate processing delay
      setTimeout(() => setStatus('processing'), 500)

      // Call the API route to execute workflow
      const response = await fetch('/api/execute-workflow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          workflowId: workflow.id,
          webhookId: workflow.webhook_id,
          userId: user.id,
          executionId,
          inputs: formData,
        }),
      })

      const data = await response.json()
      const endTime = Date.now()
      const timeElapsed = ((endTime - startTime) / 1000).toFixed(1) + 's'
      setExecutionTime(timeElapsed)

      if (!response.ok) {
        throw new Error(data.error || 'Execution failed')
      }

      setStatus('success')
      setResult(data.result)
      
      // Call the callback with the new execution
      if (data.execution) {
        onExecutionComplete(data.execution)
      }
    } catch (err: any) {
      setStatus('failed')
      setError(err.message || 'An error occurred during execution')
    }
  }

  const renderField = (field: any) => {
    const commonClasses = "input-field"

    switch (field.type) {
      case 'text':
      case 'number':
        return (
          <input
            type={field.type}
            required={field.required}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={commonClasses}
          />
        )

      case 'textarea':
        return (
          <textarea
            required={field.required}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={commonClasses}
            rows={4}
          />
        )

      case 'select':
        return (
          <select
            required={field.required}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            className={commonClasses}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((option: string) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        )

      case 'file':
        return (
          <input
            type="file"
            required={field.required}
            accept={field.accept}
            onChange={(e) => handleFileChange(field.name, e.target.files?.[0] || null)}
            className={commonClasses}
          />
        )

      default:
        return null
    }
  }

  const renderStatus = () => {
    if (status === 'idle') return null

    const statusConfig = {
      queued: {
        icon: <Clock className="h-5 w-5 animate-pulse" />,
        text: 'Queued',
        className: 'bg-blue-50 border-blue-200 text-blue-800'
      },
      processing: {
        icon: <Loader className="h-5 w-5 animate-spin" />,
        text: 'Processing...',
        className: 'bg-yellow-50 border-yellow-200 text-yellow-800'
      },
      success: {
        icon: <CheckCircle className="h-5 w-5" />,
        text: 'Completed Successfully',
        className: 'bg-green-50 border-green-200 text-green-800'
      },
      failed: {
        icon: <XCircle className="h-5 w-5" />,
        text: 'Execution Failed',
        className: 'bg-red-50 border-red-200 text-red-800'
      }
    }

    const config = statusConfig[status]

    return (
      <div className={`border-2 rounded-lg p-4 flex items-center ${config.className}`}>
        {config.icon}
        <span className="ml-2 font-semibold">{config.text}</span>
        {executionTime && status === 'success' && (
          <span className="ml-auto text-sm">Completed in {executionTime}</span>
        )}
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Execute Workflow
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {workflow.form_schema.fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            {renderField(field)}
          </div>
        ))}

        <button
          type="submit"
          disabled={creditsRemaining <= 0 || status === 'processing' || status === 'queued'}
          className="btn-primary w-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'processing' || status === 'queued' ? (
            <>
              <Loader className="h-5 w-5 mr-2 animate-spin" />
              {status === 'queued' ? 'Queued...' : 'Processing...'}
            </>
          ) : (
            <>
              <Send className="h-5 w-5 mr-2" />
              Execute Workflow
            </>
          )}
        </button>

        {creditsRemaining <= 0 && (
          <p className="text-sm text-red-600 text-center">
            You have no credits remaining. Please upgrade to continue.
          </p>
        )}
      </form>

      {/* Status Display */}
      {status !== 'idle' && (
        <div className="mt-6">
          {renderStatus()}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-lg p-4">
          <div className="flex items-start">
            <XCircle className="h-5 w-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Error</h3>
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Results Display */}
      {status === 'success' && result && (
        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Results</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <pre className="text-sm text-gray-800 whitespace-pre-wrap overflow-auto max-h-96">
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>Execution saved to history</span>
            <span className="text-green-600 font-semibold">
              Credits used: 1
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
