import { serverSupabaseClient } from '#supabase/server'
import type { Database, Tables } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body: {
    set_id: number,
    scorer: string,
    new_score: number,
  } = await readBody(event);
  const response: {
    data: Database["public"]["Functions"]["set_score"]["Returns"] | null,
    error: PostgrestError | null
  } = await supabase.rpc('set_score', {
    selected_set_id: body.set_id,
    scorer: body.scorer,
    new_score: body.new_score,
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update set score',
    })
  }
  return body.set_id
})
