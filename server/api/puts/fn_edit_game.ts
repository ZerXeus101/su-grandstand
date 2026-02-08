import { serverSupabaseServiceRole } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseServiceRole<Database>(event);
  const body = await readBody(event);
  
  const response = await supabase.rpc('fn_edit_game', {
    p_game_id: body.game_id,
    p_name: body.name,
    p_sport: body.sport,
    p_start_date: body.start_date,
    p_status: body.status
  })
  
  if (response.error) {
    console.error('RPC Error fn_edit_game:', response.error)
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to edit game: ${response.error.message}`,
    })
  }
  return response.data;
})
