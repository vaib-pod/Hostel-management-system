'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

// Action 1: Update the status of an issue (Reported -> Resolved)
export async function updateStatus(issueId: number, newStatus: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('issues')
    .update({ status: newStatus })
    .eq('id', issueId)

  if (error) {
    console.error('Error updating status:', error)
    return { error: 'Failed to update status' }
  }

  revalidatePath('/admin')
}

// Action 2: Post a new Announcement
export async function createAnnouncement(formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const isUrgent = formData.get('is_urgent') === 'on'

  const { error } = await supabase.from('announcements').insert({
    title,
    content,
    is_urgent: isUrgent
  })

  if (error) {
    console.error('Error creating announcement:', error)
    return { error: 'Failed to post announcement' }
  }

  // Refresh both Admin and Student dashboards
  revalidatePath('/admin')
  revalidatePath('/dashboard')
}