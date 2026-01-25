import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body = await readBody(event);
  const response = await supabase.rpc('fn_increment_score', {
    p_college_name: body.college_name,
    p_increment_by: body.increment_by,
    p_set_id: body.set_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to increment score',
    })
  }
  return response.data;
})
