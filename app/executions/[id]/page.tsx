import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import { ExecutionHistory } from '@/lib/types'
import ExecutionDetailContent from '@/components/ExecutionDetailContent'

interface PageProps {
  params: {
    id: string
  }
}

export default async function ExecutionDetailPage({ params }: PageProps) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const supabase = createClient()

  // Fetch execution details
  const { data: execution, error } = await supabase
    .from('execution_history')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id) // Ensure user can only see their own executions
    .single()

  if (error || !execution) {
    redirect('/dashboard')
  }

  return <ExecutionDetailContent execution={execution as ExecutionHistory} />
}
