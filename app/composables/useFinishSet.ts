import type { Tables } from "~/types/database.types";

export default async function (set_id: number) {
  try {
    const response = await $fetch<Tables<'GAME_SET'>>('/api/puts/fn_finish_set', {
      method: 'post',
      body: {
        set_id
      }
    });
    return response;
  } catch(error) {
    console.error(error);
    return error;
  }
}
