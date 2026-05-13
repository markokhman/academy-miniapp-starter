import styled from 'styled-components'

export const Wrapper = styled.div`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Title = styled.h1`
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  color: var(--tg-theme-text-color, #000);
`

export const UserCard = styled.div`
  padding: 16px;
  background: var(--tg-theme-secondary-bg-color, #efeff3);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  line-height: 1.5;
`

export const Hint = styled.div`
  font-size: 13px;
  color: var(--tg-theme-hint-color, #999);
  line-height: 1.5;
`
