/**
 * Updates the score of a specified set
 *
 * @param {number} set_id
 * @param {string} scorer
 * @param {number} new_score
 * @param {number} editor_id
 * @returns {void}
 */
export default async function (set_id: number, scorer: string, new_score: number, editor_id: number) {
  try {
    await useFetch('/api/puts/set_score', {
      method: 'post',
      body: {
        set_id,
        scorer,
        new_score,
        editor_id
      }
    })
  } catch (error) {
    console.error(error)
  }
}
