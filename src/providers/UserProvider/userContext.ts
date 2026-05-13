import { createContext } from 'react'
import type { IUser } from '@/shared/types/user'

export const UserContext = createContext<IUser | null>(null)
