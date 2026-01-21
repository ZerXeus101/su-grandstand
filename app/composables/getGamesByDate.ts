import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Queries games scheduled on the requested date
 * 
 * @param supabase SupabasdeClient
 * @param date number
 * @returns GAME[] | error
 */
export default async function (supabase: SupabaseClient, date: number) {
    const { data, error } = await supabase.rpc("get_games_by_date", {
        selected_date: date
    })
    if(error) { return error }
    return data;
}