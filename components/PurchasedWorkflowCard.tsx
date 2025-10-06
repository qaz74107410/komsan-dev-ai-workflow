'use client'

import Link from 'next/link'
import { Star, Play, Calendar } from 'lucide-react'
import * as Icons from 'lucide-react'
import { format } from '@/lib/date-utils'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

interface PurchasedWorkflowCardProps {
  purchase: any
  isFavorite: boolean
  userId: string
}

export default function PurchasedWorkflowCard({ 
  purchase, 
  isFavorite: initialIsFavorite,
  userId 
}: PurchasedWorkflowCardProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite)
  const [loading, setLoading] = useState(false)
  const workflow = purchase.workflows
  const supabase = createClient()

  const IconComponent = (Icons as any)[workflow.icon] || Icons.Workflow

  const toggleFavorite = async () => {
    setLoading(true)
    
    if (isFavorite) {
      // Remove from favorites
      await supabase
        .from('favorites')
        .delete()
        .eq('user_id', userId)
        .eq('workflow_id', workflow.id)
      
      setIsFavorite(false)
    } else {
      // Add to favorites
      await supabase
        .from('favorites')
        .insert([{
          user_id: userId,
          workflow_id: workflow.id
        }])
      
      setIsFavorite(true)
    }
    
    setLoading(false)
  }

  return (
    <div className="card group hover:border-primary-300 border-2 border-transparent relative">
      <button
        onClick={toggleFavorite}
        disabled={loading}
        className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
          isFavorite 
            ? 'bg-yellow-100 text-yellow-600 hover:bg-yellow-200' 
            : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
        }`}
      >
        <Star className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
      </button>

      <div className="flex items-start mb-4">
        <div className="p-3 bg-primary-100 text-primary-600 rounded-lg group-hover:bg-primary-200 transition-colors">
          <IconComponent className="h-8 w-8" />
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">
        {workflow.name}
      </h3>
      
      <p className="text-gray-600 mb-4 line-clamp-2">
        {workflow.description}
      </p>

      <div className="flex items-center text-sm text-gray-500 mb-4">
        <Calendar className="h-4 w-4 mr-1" />
        Purchased {format(new Date(purchase.purchased_at), 'MMM d, yyyy')}
      </div>

      <Link
        href={`/workflows/${workflow.id}`}
        className="btn-primary w-full flex items-center justify-center"
      >
        <Play className="h-4 w-4 mr-2" />
        Use Workflow
      </Link>
    </div>
  )
}
