/**
 * Deletes a set specified by the id
 *
 * @param {number} set_id
 * @returns {number} set_id
 */
export default async function (set_id: number) {
  try {
    const response = await $fetch<number>('/api/drops/delete_set', {
      method: 'post',
      body: {
        set_id
      }
    })
    return response
  } catch (error) {
    console.error(error)
    return error
  }
}
