import { createClient } from '@/lib/supabase/server'
import { User } from '@/lib/types'

export async function getCurrentUser(): Promise<User | null> {
  const supabase = createClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return null
  }

  // Fetch user details from our users table
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  if (userError || !userData) {
    return null
  }

  return userData as User
}

export async function getUserCredits(userId: string) {
  const supabase = createClient()
  
  const { data, error } = await supabase
    .from('users')
    .select('credits_used, credits_total, credits_reset_date')
    .eq('id', userId)
    .single()

  if (error || !data) {
    return null
  }

  return {
    used: data.credits_used,
    total: data.credits_total,
    remaining: data.credits_total - data.credits_used,
    resetDate: data.credits_reset_date,
  }
}
