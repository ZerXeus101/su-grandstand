export default async function (college_name: string, increment_by: number, set_id: number) {
  try {
    const response = await $fetch<number>('/api/puts/fn_increment_score', {
      method: 'post',
      body: {
        college_name,
        increment_by,
        set_id
      }
    });
    return response;
  } catch(error) {
    console.error(error);
    return error;
  }
}
