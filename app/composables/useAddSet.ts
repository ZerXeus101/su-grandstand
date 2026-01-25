import type { Tables } from '~/types/database.types'

/**
 * Adds a set under a specified game id
 *
 * @param {number} game_id
 * @param {number} set_number
 * @param {string[]} participants
 * @param {number[]} scores
 * @returns {void}
 */
export default async function (game_id: number, set_number: number, participants: string[], scores: number[]) {
  try {
    const response = await $fetch<Tables<'GAME_SET'>[] | null>('/api/posts/add_set', {
      method: 'post',
      body: {
        game_id,
        set_number,
        participants,
        scores
      }
    })
    return response
  } catch (error) {
    console.error(error)
  }
}
