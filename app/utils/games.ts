export type ScorePair = [number, number]
export type RankPair = [Team, number]

export enum GameStatus {
  DEFAULT = "DEFAULT",
  CANCELLED = "CANCELLED",
  FINISHED = "FINISHED",
  ONGOING = "ONGOING",
  SOON = "SOON",   
}

export const GameStatusText: Record<GameStatus, string> = {
  [GameStatus.DEFAULT]: 'LOADING...',
  [GameStatus.CANCELLED]: 'CANCELLED',
  [GameStatus.FINISHED]: 'FINISHED',
  [GameStatus.ONGOING]: 'ONGOING',
  [GameStatus.SOON]: 'SOON',   
}

export const GameStatusColor: Record<GameStatus, string> = {
  [GameStatus.DEFAULT]: 'bg-status-default',
  [GameStatus.CANCELLED]: 'bg-status-cancelled',
  [GameStatus.FINISHED]: 'bg-status-finished',
  [GameStatus.ONGOING]: 'bg-status-ongoing',
  [GameStatus.SOON]: 'bg-status-soon',
}

export interface GameData<PairType = ScorePair> {
  id?: number,
  sport?: Sport,
  name?: string,
  game_status?: GameStatus,
  team_left?: Team,
  team_right?: Team,
  left_score?: number,
  right_score?: number,
  set_scores?: Array<PairType>,
  start_date?: string,
}

export enum Sport {
  DEFAULT = "DEFAULT",
  BADMINTON = "BADMINTON",
  BASKETBALL = "BASKETBALL",
  CHESS = "CHESS",
  E_GAMES = "E_GAMES",
  FOOTBALL = "FOOTBALL",
  LARONG_PINOY = "LARONG_PINOY",
  LAWN_TENNIS = "LAWN_TENNIS",
  PICKLEBALL = "PICKLEBALL",
  SOFTBALL = "SOFTBALL",
  SPIKEBALL = "SPIKEBALL",
  SWIMMING = "SWIMMING",
  TABLE_TENNIS = "TABLE_TENNIS",
  TRACK_AND_FIELD = "TRACK_AND_FIELD",
  ULTIMATE_FRISBEE = "ULTIMATE_FRISBEE",
  VOLLEYBALL = "VOLLEYBALL",

  //E-Games
  COD = "COD",
  DOTA = "DOTA",
  ML = "ML",
  VALORANT = "VALORANT",
}

export type SportKey = keyof typeof Sport

export const SportIcon: Record<Sport, string> = {
  [Sport.DEFAULT]: "i-material-symbols:question-mark-rounded",
  [Sport.BADMINTON]: "i-material-symbols:badminton",
  [Sport.BASKETBALL]: "i-material-symbols:sports-basketball",
  [Sport.CHESS]: "i-material-symbols:chess-knight",
  [Sport.E_GAMES]: "i-material-symbols:gamepad",
  [Sport.FOOTBALL]: "i-material-symbols:sports-soccer",
  [Sport.LARONG_PINOY]: "i-material-symbols:sports-rounded",
  [Sport.LAWN_TENNIS]: "i-material-symbols:fitbit-raquetball",
  [Sport.PICKLEBALL]: "i-material-symbols:pickleball",
  [Sport.SOFTBALL]: "i-material-symbols:sports-baseball",
  [Sport.SPIKEBALL]: "i-material-symbols:sports-handball",
  [Sport.SWIMMING]: "i-material-symbols:pool",
  [Sport.TABLE_TENNIS]: "i-material-symbols:sports-tennis",
  [Sport.TRACK_AND_FIELD]: "i-material-symbols:sprint-rounded",
  [Sport.ULTIMATE_FRISBEE]: "i-material-symbols:orbit-outline-rounded",
  [Sport.VOLLEYBALL]: "i-material-symbols:sports-volleyball",

  //E-Games
  [Sport.COD]: 'simple-icons:counterstrike',
  [Sport.DOTA]: 'simple-icons:dota2',
  [Sport.ML]: 'simple-icons:leagueoflegends',
  [Sport.VALORANT]: 'simple-icons:valorant',
}

export const SportColor: Record<Sport, string> = {
  [Sport.DEFAULT]: "#000000",
  [Sport.BADMINTON]: "#3E7B7D",
  [Sport.BASKETBALL]: "#C9663E",
  [Sport.CHESS]: "#333333",
  [Sport.E_GAMES]: "#4A5700",
  [Sport.FOOTBALL]: "#435B3B",
  [Sport.LARONG_PINOY]: "#B33939",
  [Sport.LAWN_TENNIS]: "#889E48",
  [Sport.PICKLEBALL]: "#FF00A0",
  [Sport.SOFTBALL]: "#B3CF19",
  [Sport.SPIKEBALL]: "#7E638E",
  [Sport.SWIMMING]: "#4682B4",
  [Sport.TABLE_TENNIS]: "#C9522E",
  [Sport.TRACK_AND_FIELD]: "#D98800",
  [Sport.ULTIMATE_FRISBEE]: "#5B859E",
  [Sport.VOLLEYBALL]: "#D4AF37",

  //E-Games
  [Sport.COD]: '#4A5700',
  [Sport.DOTA]: '#BF2E1A',
  [Sport.ML]: '#000B82',
  [Sport.VALORANT]: '#6D5EAC',
}

export const SportName: Record<Sport, string> = {
  [Sport.DEFAULT]: "Loading...",
  [Sport.BADMINTON]: "Badminton",
  [Sport.BASKETBALL]: "Basketball",
  [Sport.CHESS]: "Chess",
  [Sport.E_GAMES]: "E-Games",
  [Sport.FOOTBALL]: "Football",
  [Sport.LARONG_PINOY]: "Larong Pinoy",
  [Sport.LAWN_TENNIS]: "Lawn Tennis",
  [Sport.PICKLEBALL]: "Pickleball",
  [Sport.SOFTBALL]: "Softball",
  [Sport.SPIKEBALL]: "Spikeball",
  [Sport.SWIMMING]: "Swimming",
  [Sport.TABLE_TENNIS]: "Table Tennis",
  [Sport.TRACK_AND_FIELD]: "Track and Field",
  [Sport.ULTIMATE_FRISBEE]: "Ultimate Frisbee",
  [Sport.VOLLEYBALL]: "Volleyball",

  //E-Games
  [Sport.COD]: 'CoD (Mobile)',
  [Sport.DOTA]: 'DOTA',
  [Sport.ML]: 'Mobile Legends',
  [Sport.VALORANT]: 'Valorant',
}

export const resolveKeyFromString = <T extends {DEFAULT: any}> (type_obj: T, key_string: string): T[keyof T] => {
  return key_string in type_obj && isNaN(Number(key_string))
    ? type_obj[key_string as keyof T]
    : type_obj.DEFAULT
}

import type { Database } from '~/types/database.types';

type ReceivedGameData = Database['public']['Functions']['get_games_by_sport']['Returns'];
type SetData = Database['public']['Functions']['get_sets']['Returns'];
export const processRequestedGames = (data: ReceivedGameData, sportType: Sport): GameData[] => {

  const gamesList = data as ReceivedGameData | null
  if (!gamesList) {
    return [];
  }
  
  return gamesList.map((game) => {
    const sets = game.sets as SetData || []
    // Sort sets by set_number just in case
    sets.sort((a: any, b: any) => a.set_number - b.set_number)

    const participants = sets.length > 0 && sets[0]?.set_participants ? sets[0].set_participants : []
    const teamLeftName = participants[0] || 'TBD'
    const teamRightName = participants[1] || 'TBD'

    // Calculate overall score (sets won)
    let leftWins = 0
    let rightWins = 0
    const setScores: [number, number][] = []

    sets.forEach((set: any) => {
      const s = set.set_scores || [0, 0]
      setScores.push([s[0], s[1]])
      if (set.is_completed) {
        if (s[0] > s[1]) leftWins++
        else if (s[1] > s[0]) rightWins++
      }
    })

    const data: GameData = {
      id: game.id,
      sport: sportType, // Assuming DB sport matches Sport enum or close enough
      game_status: resolveKeyFromString(GameStatus, game.status),
      team_left: resolveKeyFromString(Team, teamLeftName),
      team_right: resolveKeyFromString(Team, teamRightName),
      left_score: leftWins,
      right_score: rightWins,
      set_scores: setScores,
      start_date: game.start_date,
      name: game.name,
    }
    console.log(data);
    return data;
  })

}

