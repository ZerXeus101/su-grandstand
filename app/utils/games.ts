export type ScorePair = [number, number]
export type RankPair = [Team, number]

export const enum GameStatus {
  Default,
  Cancelled,
  Finished,
  Ongoing,
  Soon,   
}

export const GameStatusText: Record<GameStatus, string> = {
  [GameStatus.Default]: 'LOADING...',
  [GameStatus.Cancelled]: 'CANCELLED',
  [GameStatus.Finished]: 'FINISHED',
  [GameStatus.Ongoing]: 'ONGOING',
  [GameStatus.Soon]: 'SOON',   
}

export const GameStatusColor: Record<GameStatus, string> = {
  [GameStatus.Default]: '--color-card-default',
  [GameStatus.Cancelled]: '--color-card-cancelled',
  [GameStatus.Finished]: '--color-card-finished',
  [GameStatus.Ongoing]: '--color-card-ongoing',
  [GameStatus.Soon]: '--color-card-soon',   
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
  default = "default",
  badminton = "badminton",
  basketball = "basketball",
  chess = "chess",
  e_games = "e_games",
  football = "football",
  larong_pinoy = "larong_pinoy",
  lawn_tennis = "lawn_tennis",
  pickleball = "pickleball",
  softball = "softball",
  spikeball = "spikeball",
  swimming = "swimming",
  table_tennis = "table_tennis",
  track_and_field = "track_and_field",
  ultimate_frisbee = "ultimate_frisbee",
  volleyball = "volleyball",
}

export const SportsIcons: Record<Sport, string> = {
  [Sport.default]: "i-material-symbols:question-mark-rounded",
  [Sport.badminton]: "i-material-symbols:badminton",
  [Sport.basketball]: "i-material-symbols:sports-basketball",
  [Sport.chess]: "i-material-symbols:chess-knight",
  [Sport.e_games]: "i-material-symbols:gamepad",
  [Sport.football]: "i-material-symbols:sports-soccer",
  [Sport.larong_pinoy]: "i-material-symbols:sports-rounded",
  [Sport.lawn_tennis]: "i-material-symbols:fitbit-raquetball",
  [Sport.pickleball]: "i-material-symbols:pickleball",
  [Sport.softball]: "i-material-symbols:sports-baseball",
  [Sport.spikeball]: "i-material-symbols:sports-handball",
  [Sport.swimming]: "i-material-symbols:pool",
  [Sport.table_tennis]: "i-material-symbols:sports-tennis",
  [Sport.track_and_field]: "i-material-symbols:sprint-rounded",
  [Sport.ultimate_frisbee]: "i-material-symbols:orbit-outline-rounded",
  [Sport.volleyball]: "i-material-symbols:sports-volleyball",
}

export const SportsNames: Record<Sport, string> = {
  [Sport.default]: "Loading...",
  [Sport.badminton]: "Badminton",
  [Sport.basketball]: "Basketball",
  [Sport.chess]: "Chess",
  [Sport.e_games]: "E-Games",
  [Sport.football]: "Football",
  [Sport.larong_pinoy]: "Larong Pinoy",
  [Sport.lawn_tennis]: "Lawn Tennis",
  [Sport.pickleball]: "Pickleball",
  [Sport.softball]: "Softball",
  [Sport.spikeball]: "Spikeball",
  [Sport.swimming]: "Swimming",
  [Sport.table_tennis]: "Table Tennis",
  [Sport.track_and_field]: "Track and Field",
  [Sport.ultimate_frisbee]: "Ultimate Frisbee",
  [Sport.volleyball]: "Volleyball",
}