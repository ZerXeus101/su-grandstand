import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body = await readBody(event);
  const response = await supabase.rpc('fn_decrement_score', {
    p_college_name: body.college_name,
    p_decrement_by: body.decrement_by,
    p_set_id: body.set_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to decrement score',
    })
  }
  return response.data;
})
