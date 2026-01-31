'use server'

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // 1. Attempt to Login
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return redirect('/login?error=Could not authenticate user')
  }

  // 2. Check User Role
  // We fetch the profile row to see if they are 'admin' or 'student'
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', data.user.id)
    .single()

  // 3. Redirect based on Role
  if (profile?.role === 'admin' || profile?.role === 'warden') {
    redirect('/admin')
  } else {
    redirect('/dashboard')
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signUp({ email, password })

  if (error) {
    return redirect('/login?error=Could not create account')
  }

  // Signup successful -> Redirect to login to sign in
  redirect('/login?message=Account created! Please log in.')
}

export async function signout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}