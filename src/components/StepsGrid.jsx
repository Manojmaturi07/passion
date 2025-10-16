import styled from 'styled-components'

const Section = styled.section`
  padding: 24px 20px 12px;
  max-width: 1120px;
  margin: 0 auto;
`

const Heading = styled.h2`
  font-size: 1.5rem;
  margin: 0 0 14px;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
`

const Card = styled.article`
  background: var(--card);
  border: 1px solid rgba(2, 6, 23, 0.06);
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 6px 24px rgba(2, 6, 23, 0.08);
`

const StepNum = styled.span`
  display: inline-block;
  background: rgba(37,99,235,0.10);
  color: var(--primary-700);
  border: 1px solid rgba(37,99,235,0.25);
  padding: 4px 8px;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 700;
  margin-bottom: 8px;
`

const StepTitle = styled.h3`
  margin: 8px 0 6px;
  font-size: 1.05rem;
`

const StepText = styled.p`
  margin: 0;
  color: var(--muted);
  font-size: 0.95rem;
`

export default function StepsGrid({ steps }) {
  return (
    <Section>
      <Heading>Your path, one step at a time</Heading>
      <Grid>
        {steps.map((s, idx) => (
          <Card key={s.id ?? idx}>
            <StepNum>Step {idx + 1}</StepNum>
            <StepTitle>{s.title}</StepTitle>
            <StepText>{s.description}</StepText>
          </Card>
        ))}
      </Grid>
    </Section>
  )
}


