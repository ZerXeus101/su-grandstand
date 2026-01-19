export type SetScore = [number, number]

export const GameStatus: Record<string, string> = {
    "default": 'loading...',
    "cancelled": 'cancelled',
    "finished": 'finished',
    "ongoing": 'ongoing',
    "soon": 'soon',   
}

export interface GameData {
    sport?: Sport,
    game_status?: string,
    team_left?: Team,
    team_right?: Team,
    left_score?: number,
    right_score?: number,
    set_scores?: Array<SetScore>,
}

export enum Sport {
  default,
  badminton,
  basketball,
  chess,
  e_games,
  football,
  larong_pinoy,
  lawn_tennis,
  pickleball,
  softball,
  spikeball,
  swimming,
  table_tennis,
  track_and_field,
  ultimate_frisbee,
  volleyball,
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