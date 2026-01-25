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
 * @returns {get_games_by_sport | error} get_games_by_sport | error
 */
export default async function (sport: string, date: number) {
  try {
    const request: {
      data: {
        value: Database['public'
        ]['Functions'
        ]['get_games_by_sport'
        ]['Returns'][] | null
      }
    } = await useFetch('/api/gets/get_games_by_sport', {
      method: 'post',
      body: {
        sport,
        date
      }
    })
    return request.data.value
  } catch (error) {
    console.error(error)
    return error
  }
}
