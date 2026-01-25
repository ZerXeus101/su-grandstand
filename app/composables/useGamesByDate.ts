import type { Tables } from '~/types/database.types'

/**
 * Queries games scheduled on the requested date
 *
 * @param {number} date
 * @returns {GAME[] | error}
 */
export default async function (date: number) {
  try {
    const response = await $fetch<Tables<'GAME'>[] | null>('/api/gets/get_games_by_date', {
      method: 'post',
      body: {
        date
      }
    })
    return response
  } catch (error) {
    console.error(error)
    return error
  }
}
