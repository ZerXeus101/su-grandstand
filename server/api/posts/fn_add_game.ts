import { serverSupabaseClient } from '#supabase/server';
import type { Database } from '~~/app/types/database.types';

export default defineEventHandler(async (event) => {
  const supabase = await serverSupabaseClient<Database>(event);
  const body = await readBody(event);
  const response = await supabase.rpc('fn_add_game', {
    p_name: body.name,
    p_sport: body.sport,
    p_start_date: body.start_date,
    p_winning_sets_needed: body.winning_sets_needed
  })
  if (response.error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to add game',
    })
  }
  return response.data;
})
