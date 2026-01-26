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
  sport?: Sport,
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

export const SportsIcons: Record<Sport, string> = {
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

export const SportsNames: Record<Sport, string> = {
  [Sport.DEFAULT]: "Loading...",
  [Sport.BADMINTON]: "BADMINTON",
  [Sport.BASKETBALL]: "BASKETBALL",
  [Sport.CHESS]: "CHESS",
  [Sport.E_GAMES]: "E-Games",
  [Sport.FOOTBALL]: "FOOTBALL",
  [Sport.LARONG_PINOY]: "Larong Pinoy",
  [Sport.LAWN_TENNIS]: "Lawn Tennis",
  [Sport.PICKLEBALL]: "PICKLEBALL",
  [Sport.SOFTBALL]: "SOFTBALL",
  [Sport.SPIKEBALL]: "SPIKEBALL",
  [Sport.SWIMMING]: "SWIMMING",
  [Sport.TABLE_TENNIS]: "TABLE TENNIS",
  [Sport.TRACK_AND_FIELD]: "TRACK AND FIELD",
  [Sport.ULTIMATE_FRISBEE]: "ULTIMATE FRISBEE",
  [Sport.VOLLEYBALL]: "VOLLEYBALL",
}