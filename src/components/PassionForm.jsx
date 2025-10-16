import { useMemo, useState } from 'react'
import styled from 'styled-components'

const Section = styled.section`
  padding: 24px 20px 72px;
  max-width: 840px;
  margin: 0 auto;
`

const Heading = styled.h2`
  font-size: 1.5rem;
  margin: 0 0 14px;
  text-align: center;
`

const Card = styled.div`
  background: var(--card);
  border: 1px solid rgba(2, 6, 23, 0.06);
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 6px 24px rgba(2, 6, 23, 0.08);
`

const Form = styled.form`
  display: grid;
  gap: 12px;
`

const Row = styled.div`
  display: grid;
  gap: 10px;
  grid-template-columns: 1fr 140px;
  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`

const Input = styled.input`
  background: #ffffff;
  border: 1px solid rgba(2, 6, 23, 0.12);
  color: var(--text);
  padding: 12px 14px;
  border-radius: 12px;
  outline: none;
  font-size: 1rem;
`

const Button = styled.button`
  background: var(--success);
  color: #052e2b;
  border: 0;
  padding: 12px 16px;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;
  &:hover { filter: brightness(0.95); }
  &:active { transform: translateY(1px); }
`

const Advice = styled.div`
  margin-top: 8px;
  color: var(--muted);
  font-size: 0.98rem;
`

export default function PassionForm({ adviceBank }) {
  const [passion, setPassion] = useState('')
  const [submitted, setSubmitted] = useState('')

  const advice = useMemo(() => {
    const key = (submitted || '').toLowerCase().trim()
    if (!key) return ''
    const exact = adviceBank[key]
    if (exact) return exact
    // fallback: choose one general advice snippet
    const generic = adviceBank['general'] ?? []
    if (Array.isArray(generic) && generic.length > 0) {
      return generic[Math.floor(Math.random() * generic.length)]
    }
    return 'Take one small action today that your future self will thank you for.'
  }, [submitted, adviceBank])

  function onSubmit(e) {
    e.preventDefault()
    setSubmitted(passion)
  }

  return (
    <Section>
      <Heading>What are you passionate about?</Heading>
      <Card>
        <Form onSubmit={onSubmit}>
          <Row>
            <label htmlFor="passion" className="sr-only">Your passion</label>
            <Input
              id="passion"
              value={passion}
              onChange={(e) => setPassion(e.target.value)}
              placeholder="e.g. writing, design, teaching, fitness..."
              aria-label="Your passion"
            />
            <Button type="submit">Get advice</Button>
          </Row>
          <Advice aria-live="polite">
            {submitted && advice && (
              <span>
                For {submitted}: {advice}
              </span>
            )}
          </Advice>
        </Form>
      </Card>
    </Section>
  )
}


