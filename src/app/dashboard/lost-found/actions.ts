'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createLostItem(formData: FormData) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  // 1. Handle Image Upload
  const file = formData.get('image') as File
  let imageUrl = null

  if (file && file.size > 0) {
    const fileName = `lost-found-${Date.now()}-${file.name}`
    const { error: uploadError } = await supabase.storage
      .from('uploads')
      .upload(fileName, file)

    if (!uploadError) {
      imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/uploads/${fileName}`
    }
  }

  // 2. Insert Data
  await supabase.from('lost_found').insert({
    user_id: user.id,
    title: formData.get('title') as string,
    description: formData.get('description') as string,
    location: formData.get('location') as string,
    type: formData.get('type') as string,
    contact_info: formData.get('contact') as string,
    status: 'open',
    image_url: imageUrl // <--- Save the URL
  })

  revalidatePath('/dashboard/lost-found')
}

export async function markAsClaimed(itemId: number) {
  const supabase = await createClient()
  await supabase.from('lost_found').update({ status: 'claimed' }).eq('id', itemId)
  revalidatePath('/dashboard/lost-found')
}