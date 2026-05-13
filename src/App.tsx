import { type FC } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from '@/pages/Home/Home'
import { QueryProvider } from '@/providers/QueryProvider'
import { UserProvider } from '@/providers/UserProvider'
import { initEruda } from '@/shared/utils/initEruda'
import { mountTgApp } from '@/shared/utils/initApp'

mountTgApp()
initEruda()

export const App: FC = () => {
  return (
    <QueryProvider>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </UserProvider>
    </QueryProvider>
  )
}
