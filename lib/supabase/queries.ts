import { createClient } from '@/lib/supabase/server'

// Profile queries
export async function getProfile(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) console.error('Error fetching profile:', error)
  return data
}

export async function updateProfile(userId: string, updates: any) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single()

  if (error) console.error('Error updating profile:', error)
  return data
}

// Health check-in queries
export async function createHealthCheckIn(userId: string, checkIn: any) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('health_checkins')
    .insert({
      user_id: userId,
      ...checkIn,
    })
    .select()
    .single()

  if (error) console.error('Error creating check-in:', error)
  return data
}

export async function getHealthCheckIns(userId: string, limit = 30) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('health_checkins')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (error) console.error('Error fetching check-ins:', error)
  return data || []
}

// Community profile queries
export async function createCommunityProfile(userId: string, profile: any) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('community_profiles')
    .insert({
      user_id: userId,
      ...profile,
    })
    .select()
    .single()

  if (error) console.error('Error creating community profile:', error)
  return data
}

export async function getCommunityProfile(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('community_profiles')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) console.error('Error fetching community profile:', error)
  return data
}

// Chat queries
export async function createChat(userId: string, title: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('chats')
    .insert({
      user_id: userId,
      title,
    })
    .select()
    .single()

  if (error) console.error('Error creating chat:', error)
  return data
}

export async function getUserChats(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('chats')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false })

  if (error) console.error('Error fetching chats:', error)
  return data || []
}

export async function addMessage(chatId: string, userId: string, role: 'user' | 'assistant', content: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('messages')
    .insert({
      chat_id: chatId,
      user_id: userId,
      role,
      content,
    })
    .select()
    .single()

  if (error) console.error('Error adding message:', error)
  return data
}

export async function getMessages(chatId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('chat_id', chatId)
    .order('created_at', { ascending: true })

  if (error) console.error('Error fetching messages:', error)
  return data || []
}

// Resource queries
export async function getResources(category?: string) {
  const supabase = await createClient()
  let query = supabase
    .from('resources')
    .select('*')
    .order('created_at', { ascending: false })

  if (category) {
    query = query.eq('category', category)
  }

  const { data, error } = await query
  if (error) console.error('Error fetching resources:', error)
  return data || []
}

export async function addBookmark(userId: string, resourceId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('bookmarks')
    .insert({
      user_id: userId,
      resource_id: resourceId,
    })
    .select()
    .single()

  if (error) console.error('Error adding bookmark:', error)
  return data
}

export async function removeBookmark(userId: string, resourceId: string) {
  const supabase = await createClient()
  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('user_id', userId)
    .eq('resource_id', resourceId)

  if (error) console.error('Error removing bookmark:', error)
}

export async function getBookmarks(userId: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('bookmarks')
    .select('*, resources(*)')
    .eq('user_id', userId)

  if (error) console.error('Error fetching bookmarks:', error)
  return data || []
}
