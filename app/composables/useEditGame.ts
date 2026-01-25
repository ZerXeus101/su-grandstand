import type { Tables } from "~/types/database.types";

export default async function (game_id: number, name?: string, sport?: string, start_date?: string, status?: string) {
  try {
    const request: { 
      data: { 
        value: Tables<'GAME'> 
      }
    } = await useFetch('/api/puts/fn_edit_game', {
      method: 'post',
      body: {
        game_id,
        name,
        sport,
        start_date,
        status
      }
    });
    return request.data.value;
  } catch(error) {
    console.error(error);
    return error;
  }
}
