/**
 * Deletes a set specified by the id
 *
 * @param {number} set_id
 * @returns {void}
 */
export default async function (set_id: number) {
  try {
    await useFetch('/api/drops/delete_set', {
      method: 'post',
      body: {
        set_id
      }
    })
  } catch (error) {
    console.error(error)
  }
}
