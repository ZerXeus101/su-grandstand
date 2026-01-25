import type { Database } from '~/types/database.types'

/**
 * Queries sets under a game specified by the game's id
 *
 * @param {number} game_id
 * @returns {get_sets | error} get_sets | error
 */
export default async function (game_id: number) {
  try {
    const response = await $fetch<Database['public']['Functions']['get_sets']['Returns'][] | null>('/api/gets/get_sets', {
      method: 'post',
      body: {
        game_id
      }
    })
    return response
  } catch (error) {
    console.error(error)
    return error
  }
}
