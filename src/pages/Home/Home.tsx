import { type FC } from 'react'
import { useUser } from '@/shared/hooks/useUser'
import { Wrapper, Title, UserCard, Hint } from './style'

export const Home: FC = () => {
  const user = useUser()

  return (
    <Wrapper>
      <Title>Привет, {user.first_name}!</Title>

      <UserCard>
        <div>
          <b>tg_id:</b> {user.tg_id}
        </div>
        {user.username && (
          <div>
            <b>username:</b> @{user.username}
          </div>
        )}
        {user.language_code && (
          <div>
            <b>language_code:</b> {user.language_code}
          </div>
        )}
        {user.is_premium && <div>Premium-юзер</div>}
      </UserCard>

      <Hint>
        Подпись initData проверена бэкендом. Этот юзер — точно реальный человек
        из Telegram, не фейк.
      </Hint>
    </Wrapper>
  )
}
