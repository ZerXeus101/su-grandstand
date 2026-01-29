export type ScorePair = [number, number]
export type RankPair = [Team, number]

export const enum GameStatus {
  DEFAULT,
  CANCELLED,
  FINISHED,
  ONGOING,
  SOON,   
}

export const GameStatusText: Record<GameStatus, string> = {
  [GameStatus.DEFAULT]: 'LOADING...',
  [GameStatus.CANCELLED]: 'CANCELLED',
  [GameStatus.FINISHED]: 'FINISHED',
  [GameStatus.ONGOING]: 'ONGOING',
  [GameStatus.SOON]: 'SOON',   
}

export const GameStatusColor: Record<GameStatus, string> = {
  [GameStatus.DEFAULT]: '--color-card-default',
  [GameStatus.CANCELLED]: '--color-card-cancelled',
  [GameStatus.FINISHED]: '--color-card-finished',
  [GameStatus.ONGOING]: '--color-card-ongoing',
  [GameStatus.SOON]: '--color-card-soon',   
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
  DEFAULT = "default",
  BADMINTON = "badminton",
  BASKETBALL = "basketball",
  CHESS = "chess",
  E_GAMES = "e_games",
  FOOTBALL = "football",
  LARONG_PINOY = "larong_pinoy",
  LAWN_TENNIS = "lawn_tennis",
  PICKLEBALL = "pickleball",
  SOFTBALL = "softball",
  SPIKEBALL = "spikeball",
  SWIMMING = "swimming",
  TABLE_TENNIS = "table_tennis",
  TRACK_AND_FIELD = "track_and_field",
  ULTIMATE_FRISBEE = "ultimate_frisbee",
  VOLLEYBALL = "volleyball",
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
}

export const resolveSportType = (type_str: string) => {
  const sportType = Object.keys(Sport).includes(type_str.toUpperCase())?
        Sport[type_str as SportKey] :
        null
    return sportType
}