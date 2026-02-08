import type { Tables } from "~/types/database.types";

export default async function (game_id: number, name?: string, sport?: string, start_date?: string, status?: string) {
  try {
    const response = await $fetch<Tables<'GAME'>>('/api/puts/fn_edit_game', {
      method: 'post',
      body: {
        game_id: Number(game_id),
        name,
        sport,
        start_date,
        status
      }
    });
    return response;
  } catch(error) {
    console.error(error);
    return error;
  }
}
