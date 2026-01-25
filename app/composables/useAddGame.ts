import type { Tables } from "~/types/database.types";

export default async function (name: string, sport: string, start_date: string | undefined, winning_sets_needed: number) {
  try {
    const request: { 
      data: { 
        value: Tables<'GAME'> 
      }
    } = await useFetch('/api/posts/fn_add_game', {
      method: 'post',
      body: {
        name,
        sport,
        start_date,
        winning_sets_needed
      }
    });
    return request.data.value;
  } catch(error) {
    console.error(error);
    return error;
  }
}
