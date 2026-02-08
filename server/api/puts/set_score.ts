import { serverSupabaseServiceRole } from '#supabase/server'
import type { Database } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseServiceRole<Database>(event);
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
      statusMessage: `Failed to update set score: ${response.error.message}`,
    })
  }
  return body.set_id
})
