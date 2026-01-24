/**
 * Deletes a set specified by the id
 *
 * @param {number} set_id
 * @returns {number} set_id
 */
export default async function (set_id: number) {
  try {
    const request: {
      data: {
        value: number
      }
    } = await useFetch('/api/drops/delete_set', {
      method: 'post',
      body: {
        set_id
      }
    })
    return request.data.value
  } catch (error) {
    console.error(error)
    return error
  }
}
