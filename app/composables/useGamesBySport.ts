import type { Database } from '~/types/database.types'

/**
 * Queries games under a specified sport and scheduled on a specified date
 *
 * Each game returned will have an array property called 'sets' containing:
 * @property {number} id
 * @property {boolean} is_completed
 * @property {number} set_number
 * @property {string[]} participants
 * @property {number[]} scores
 *
 * ----------------------------------------------
 * @param {string} sport
 * @param {number} date
 * @param {number} hour
 * @returns {get_games_by_sport | error} get_games_by_sport | error
 */
export default async function (sport: string, date: number, hour: number) {
  try {
    const response = await $fetch<Database['public']['Functions']['get_games_by_sport']['Returns'] | null>('/api/gets/get_games_by_sport', {
      method: 'post',
      body: {
        sport,
        date,
        hour
      }
    })
    return response
  } catch (error) {
    console.error(error)
    return null
  }
}
