import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { Workflow, ExecutionHistory } from '@/lib/types'
import WorkflowPageContent from '@/components/WorkflowPageContent'

interface PageProps {
  params: {
    id: string
  }
}

export default async function WorkflowPage({ params }: PageProps) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const supabase = createClient()
  const workflowId = parseInt(params.id)

  // Fetch workflow details
  const { data: workflow, error } = await supabase
    .from('workflows')
    .select('*')
    .eq('id', workflowId)
    .single()

  if (error || !workflow) {
    redirect('/dashboard')
  }

  // Check if user has purchased this workflow
  const { data: purchase } = await supabase
    .from('purchases')
    .select('*')
    .eq('user_id', user.id)
    .eq('workflow_id', workflowId)
    .single()

  // Check if favorited
  const { data: favorite } = await supabase
    .from('favorites')
    .select('*')
    .eq('user_id', user.id)
    .eq('workflow_id', workflowId)
    .single()

  // Fetch recent executions for this workflow
  const { data: recentExecutions } = await supabase
    .from('execution_history')
    .select('*')
    .eq('user_id', user.id)
    .eq('workflow_id', workflowId)
    .order('created_at', { ascending: false })
    .limit(3)

  return (
    <WorkflowPageContent
      workflow={workflow as unknown as Workflow}
      user={user}
      isPurchased={!!purchase}
      isFavorite={!!favorite}
      recentExecutions={recentExecutions as ExecutionHistory[]}
    />
  )
}
