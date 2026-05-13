import { $api } from './config'
import type { IUser } from '@/shared/types/user'

export const getMe = async (): Promise<IUser> => {
  const { data } = await $api.get<{ data: IUser }>('/api/me')
  return data.data
}
