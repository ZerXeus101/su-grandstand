import { serverSupabaseClient } from '#supabase/server'
import type { Database, Tables } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event)
  const body: { date: number } = await readBody(event)
  const response: {
    data: Tables<'GAME'>[] | null
    error: PostgrestError | null
  } = await supabase.rpc('get_games_by_date', {
    selected_date: body.date
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to retrieve games',
    })
  }
  return response.data; 
})
