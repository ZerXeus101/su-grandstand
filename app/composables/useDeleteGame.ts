export default async function (game_id: number) {
  try {
    const request: { 
      data: { 
        value: number 
      }
    } = await useFetch('/api/drops/fn_delete_game', {
      method: 'post',
      body: {
        game_id
      }
    });
    return request.data.value;
  } catch(error) {
    console.error(error);
    return error;
  }
}
