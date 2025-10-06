'use client'

import Link from 'next/link'
import { Workflow } from '@/lib/types'
import { ArrowRight, Check } from 'lucide-react'
import * as Icons from 'lucide-react'

interface WorkflowCardProps {
  workflow: Workflow
}

export default function WorkflowCard({ workflow }: WorkflowCardProps) {
  // Get the icon component dynamically
  const IconComponent = (Icons as any)[workflow.icon] || Icons.Workflow

  return (
    <div className="card group hover:border-primary-300 border-2 border-transparent">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-primary-100 text-primary-600 rounded-lg group-hover:bg-primary-200 transition-colors">
          <IconComponent className="h-8 w-8" />
        </div>
        <span className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm font-medium">
          {workflow.category}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {workflow.name}
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-2">
        {workflow.description}
      </p>

      <div className="space-y-2 mb-6">
        {workflow.features.slice(0, 3).map((feature, index) => (
          <div key={index} className="flex items-center text-sm text-gray-700">
            <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div>
          <span className="text-2xl font-bold text-gray-900">
            ${workflow.price}
          </span>
          <span className="text-gray-500 text-sm ml-1">one-time</span>
        </div>
        
        <Link
          href={`/workflows/${workflow.id}`}
          className="flex items-center text-primary-600 hover:text-primary-700 font-semibold transition-colors"
        >
          Learn More
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    </div>
  )
}
