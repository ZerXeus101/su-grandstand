/**
 * Updates the score of a specified set
 *
 * @param {number} set_id
 * @param {string} scorer
 * @param {number} new_score
 * @param {number} editor_id
 * @returns {number} set_id
 */
export default async function (set_id: number, scorer: string, new_score: number, editor_id: number) {
  try {
    const request: {
      data: {
        value: number
      }
    } = await useFetch('/api/puts/set_score', {
      method: 'post',
      body: {
        set_id,
        scorer,
        new_score,
        editor_id
      }
    })
    return request.data.value
  } catch (error) {
    console.error(error)
    return error
  }
}
