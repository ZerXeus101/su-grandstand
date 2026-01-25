import { serverSupabaseClient } from '#supabase/server'
import type { Database } from '~~/app/types/database.types'
import type { PostgrestError } from '@supabase/supabase-js'

export default defineEventHandler(async (event) => {
	const supabase = await serverSupabaseClient<Database>(event);
	const body: { 
		game_id: number 
	} = await readBody(event);
	const response: { 
		data: Database['public'
		]['Functions'
		]['get_sets'
		]['Returns'] | null, 
		error: PostgrestError | null
	} = await supabase.rpc('get_sets', {
		selected_game_id: body.game_id
	})
	if (response.error) {
		throw createError({
			statusCode: 500,
			statusMessage: 'Failed to retrieve sets',
		})
	}
	return response.data;
})
