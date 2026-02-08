import { serverSupabaseServiceRole } from '#supabase/server'
import type { Database, Tables } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseServiceRole<Database>(event);
  const body: {
    game_id: number,
    status: string,
  } = await readBody(event);
  const response: {
    data: Tables<'GAME'>[] | null,
    error: PostgrestError | null
  } = await supabase.rpc('edit_game_status', {
    game_id: body.game_id,
    new_status: body.status,
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to edit game status: ${response.error.message}`,
    })
  }
  return response.data
})
