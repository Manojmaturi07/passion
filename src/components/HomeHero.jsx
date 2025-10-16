import styled from 'styled-components'

const Wrapper = styled.section`
  padding: 72px 20px 24px;
  max-width: 1120px;
  margin: 0 auto;
  text-align: center;
`

const Title = styled.h1`
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.1;
  margin: 0 0 12px;
  letter-spacing: -0.02em;
`

const Subtitle = styled.p`
  color: var(--muted);
  font-size: clamp(1rem, 2vw, 1.125rem);
  margin: 0 auto 28px;
  max-width: 720px;
`

const CTA = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
`

const Button = styled.button`
  background: var(--primary);
  color: white;
  border: 0;
  padding: 12px 18px;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.05s ease;
  &:hover { background: var(--primary-700); }
  &:active { transform: translateY(1px); }
`

const Ghost = styled(Button)`
  background: transparent;
  color: var(--primary-700);
  border: 1px solid rgba(2, 6, 23, 0.08);
  &:hover { background: rgba(37,99,235,0.06); }
`

export default function HomeHero({ onStart }) {
  return (
    <Wrapper>
      <Title>WayToYourPassion</Title>
      <Subtitle>
        Discover what energizes you, take small steps, and build a path that
        aligns your daily actions with what you truly care about.
      </Subtitle>
      <CTA>
        <Button onClick={onStart}>Start your journey</Button>
        <Ghost onClick={onStart}>Show me the steps</Ghost>
      </CTA>
    </Wrapper>
  )
}


