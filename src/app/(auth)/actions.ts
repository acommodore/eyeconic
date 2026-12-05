'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

function redirectWithAuthError(action: string, error: { message?: string } | null): never {
  const message = error?.message || 'Could not authenticate user'
  console.error(`[auth:${action}]`, error)
  redirect(`/login?message=${encodeURIComponent(message)}`)
}

export async function login(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  }

  const { error } = await supabase.auth.signInWithPassword(data)

  if (error) {
    redirectWithAuthError('login', error)
  }

  revalidatePath('/', 'layout')
  redirect('/home')
}

export async function signup(formData: FormData) {
  const supabase = await createClient()

  const data = {
    email: formData.get('email') as string,
    password: formData.get('password') as string,
    options: {
      data: {
        username: formData.get('username') as string,
      }
    }
  }

  const { error } = await supabase.auth.signUp(data)

  if (error) {
    redirectWithAuthError('signup', error)
  }

  revalidatePath('/', 'layout')
  redirect('/onboarding')
}
