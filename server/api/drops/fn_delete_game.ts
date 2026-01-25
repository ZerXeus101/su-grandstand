import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body = await readBody(event);
  const response = await supabase.rpc('fn_delete_game', {
    p_game_id: body.game_id
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to delete game',
    })
  }
  return response.data;
})
