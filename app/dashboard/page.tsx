import { redirect } from 'next/navigation'
import { getCurrentUser } from '@/lib/auth'
import { createClient } from '@/lib/supabase/server'
import DashboardContent from '@/components/DashboardContent'
import { Workflow, ExecutionHistory, Purchase } from '@/lib/types'

export default async function DashboardPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  const supabase = createClient()

  // Fetch user's purchased workflows
  const { data: purchases } = await supabase
    .from('purchases')
    .select('*, workflows(*)')
    .eq('user_id', user.id)
    .order('purchased_at', { ascending: false })

  // Fetch user's execution history
  const { data: executions } = await supabase
    .from('execution_history')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(20)

  // Fetch user's favorites
  const { data: favorites } = await supabase
    .from('favorites')
    .select('workflow_id')
    .eq('user_id', user.id)

  const favoriteIds = favorites?.map(f => f.workflow_id) || []

  return (
    <DashboardContent
      user={user}
      purchases={purchases as any}
      executions={executions as ExecutionHistory[]}
      favoriteIds={favoriteIds}
    />
  )
}
