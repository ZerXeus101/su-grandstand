import type { Tables } from "~/types/database.types";

export default async function (set_id: number) {
  try {
    const request: { 
      data: { 
        value: Tables<'GAME_SET'> 
      }
    } = await useFetch('/api/puts/fn_finish_set', {
      method: 'post',
      body: {
        set_id
      }
    });
    return request.data.value;
  } catch(error) {
    console.error(error);
    return error;
  }
}
