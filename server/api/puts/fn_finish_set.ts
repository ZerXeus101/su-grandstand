import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body = await readBody(event);
  const response = await supabase.rpc('fn_finish_set', {
    p_set_id: body.set_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to finish set',
    })
  }
  return response.data;
})
