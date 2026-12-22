
import supabase from './supabase'

// Create a new account
export async function signUp(fullName, email, password) {
  if (password.length < 8) {
    return {
      error: { message: 'Password must be at least 8 characters.' }
    }
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password: password,
    options: {
      data: {
        full_name: fullName
      },
      emailRedirectTo: `${window.location.origin}/login`
    }
  })

  return { data, error }
}

// Log in to an account
export async function logIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: password
  })

  return { data, error }
}

// Log out of an account
export async function logOut() {
  const { data, error } = await supabase.auth.signOut()

  return { data, error }
}

// Send an 8-digit password recovery code
export async function forgotPassword(email) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email.trim().toLowerCase()
  )

  return { data, error }
}

// Verify the password recovery code
export async function verifyResetCode(email, code) {
  const { data, error } = await supabase.auth.verifyOtp({
    email: email.trim().toLowerCase(),
    token: code,
    type: 'recovery'
  })

  return { data, error }
}

// Update the account password
export async function updatePassword(password) {
  if (password.length < 8) {
    return {
      error: { message: 'Password must be at least 8 characters.' }
    }
  }

  const { data, error } = await supabase.auth.updateUser({
    password: password
  })

  return { data, error }
}
