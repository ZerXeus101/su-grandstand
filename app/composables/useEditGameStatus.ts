/**
 * Adds a set under a specified game id
 *
 * @param {number} game_id
 * @param {string} status
 * @param {number} editor_id
 * @returns {number} game_id
 */
export default async function (game_id: number, status: string, editor_id: number) {
  try {
    const request: {
      data: {
        value: number
      }
    } = await useFetch('/api/puts/edit_game_status', {
      method: 'post',
      body: {
        game_id,
        status,
        editor_id
      }
    })
    return request.data.value
  } catch (error) {
    console.error(error)
    return error
  }
}
