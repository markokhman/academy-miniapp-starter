export interface IUser {
  id: number
  tg_id: number
  first_name: string
  last_name?: string | null
  username?: string | null
  language_code?: string | null
  is_premium?: boolean
  photo_url?: string | null
}
