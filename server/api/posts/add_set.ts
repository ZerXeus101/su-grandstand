import { serverSupabaseServiceRole } from '#supabase/server'
import type { Database, Tables } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseServiceRole<Database>(event);
  const body: {
    game_id: number,
    set_number: number,
    participants: string[],
    scores: number[]
  } = await readBody(event);
  const response: {
    data: Tables<'GAME_SET'>[] | null,
    error: PostgrestError | null
  } = await supabase.rpc('add_set', {
    within_game_id: body.game_id,
    new_set_number: body.set_number,
    participants: body.participants,
    scores: body.scores
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to add set: ${response.error.message}`,
    })
  }
  return response.data
})
