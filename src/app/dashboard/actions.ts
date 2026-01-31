'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createIssue(formData: FormData) {
  const supabase = await createClient()

  // 1. Get User
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // 2. Handle Image Upload
  const file = formData.get('image') as File
  let imageUrl = null

  if (file && file.size > 0) {
    const fileName = `${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage
      .from('uploads')
      .upload(fileName, file)

    if (!uploadError) {
      // Construct Public URL manually to avoid extra API calls
      imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/uploads/${fileName}`
    }
  }

  // 3. Insert Data
  const { error } = await supabase.from('issues').insert({
    user_id: user.id,
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    category: formData.get('category') as string,
    priority: formData.get('priority') as string,
    is_private: formData.get('is_private') === 'on',
    status: 'reported',
    image_url: imageUrl // <--- Save the URL
  })

  if (error) {
    console.error(error)
    return { error: 'Failed to create issue' }
  }

  revalidatePath('/dashboard')
  redirect('/dashboard')
}