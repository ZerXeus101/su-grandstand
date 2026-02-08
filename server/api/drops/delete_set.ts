import { serverSupabaseServiceRole } from '#supabase/server'
import type { Database, Tables } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseServiceRole<Database>(event);
  const body: {
    set_id: number
  } = await readBody(event);
  const response: {
    data: Tables<'GAME_SET'>[] | null,
    error: PostgrestError | null
  } = await supabase.rpc('delete_set', {
    selected_set_id: body.set_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to delete set: ${response.error.message}`,
    })
  }
  return response.data
})
