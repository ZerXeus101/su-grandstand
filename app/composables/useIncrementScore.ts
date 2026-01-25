export default async function (college_name: string, increment_by: number, set_id: number) {
  try {
    const request: { 
      data: { 
        value: number 
      }
    } = await useFetch('/api/puts/fn_increment_score', {
      method: 'post',
      body: {
        college_name,
        increment_by,
        set_id
      }
    });
    return request.data.value;
  } catch(error) {
    console.error(error);
    return error;
  }
}
