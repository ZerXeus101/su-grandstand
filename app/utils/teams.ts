export const enum Team {
    default = "loading...",
    tigers = "Tigers",
    bulls = "Bulls",
}

export const TeamLogo: Record<Team, String> = {
    "loading...": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    "Tigers": "https://static.www.nfl.com/image/private/f_auto/league/ijrplti0kmzsyoaikhv1",
    "Bulls": "https://static.www.nfl.com/image/upload/f_auto/league/bedyixmmjhszfcx5wv2l",
}
