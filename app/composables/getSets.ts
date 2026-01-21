import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Queries sets under a game specified by the game's id
 * 
 * @param supabase 
 * @param game_id 
 * @returns GAME_SET[] | error
 */
export default async function (supabase: SupabaseClient, game_id: number) {
    const { data, error } = await supabase.rpc("get_sets", {
        selected_game_id: game_id
    })
    if(error) { return error }
    return data;
}