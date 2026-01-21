import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "../../database.types.ts";

/**
 * Queries games under a specified sport and scheduled on a specified date
 * 
 * @param supabase 
 * @param sport 
 * @param date 
 * @returns GAME[] | error
 */
export default async function (supabase: SupabaseClient, sport: string, date: number) {
    const { data, error } = await supabase.rpc("get_games_by_sport", {
        selected_sport: sport,
        day: date
    })
    if(error) { return error }
    return data;
}