import { serverSupabaseClient } from '#supabase/server'
import type { Database } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body: {
    game_id: number,
    status: string,
    editor_id: number
  } = await readBody(event);
  const response: {
    data: undefined | null,
    error: PostgrestError | null
  } = await supabase.rpc('edit_game_status', {
    game_id: body.game_id,
    new_status: body.status,
    editor_id: body.editor_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to edit game status',
    })
  }
  return body.game_id
})
