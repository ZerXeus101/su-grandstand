import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event)
  const body: {
    sport: string
    date: number
    hour: number
  } = await readBody(event)
  const response: {
    data: Database['public'
    ]['Functions'
    ]['get_games_by_sport'
    ]['Returns'] | null
    error: PostgrestError | null
  } = await supabase.rpc('get_games_by_sport', {
    selected_sport: body.sport,
    day: body.date,
    hour: body.hour
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to retrieve games',
    })
  }
  return response.data;
})
