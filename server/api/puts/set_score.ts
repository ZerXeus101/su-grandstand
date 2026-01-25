import { serverSupabaseClient } from '#supabase/server'
import type { Database } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body: {
    set_id: number,
    scorer: string,
    new_score: number,
    editor_id: number
  } = await readBody(event);
  const response: {
    data: undefined | null,
    error: PostgrestError | null
  } = await supabase.rpc('set_score', {
    selected_set_id: body.set_id,
    scorer: body.scorer,
    new_score: body.new_score,
    editor_id: body.editor_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to update set score',
    })
  }
  return body.set_id
})
