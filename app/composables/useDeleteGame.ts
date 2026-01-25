export default async function (game_id: number) {
  try {
    const response = await $fetch<number>('/api/drops/fn_delete_game', {
      method: 'post',
      body: {
        game_id
      }
    });
    return response;
  } catch(error) {
    console.error(error);
    return error;
  }
}
