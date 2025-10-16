import { useRef } from 'react'
import HomeHero from './components/HomeHero'
import StepsGrid from './components/StepsGrid'
import PassionForm from './components/PassionForm'
import { GlobalStyle } from './styles/GlobalStyle'
import { steps, adviceBank } from './data/sample'

export default function App() {
  const stepsRef = useRef(null)

  function focusSteps() {
    stepsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <GlobalStyle />
      <HomeHero onStart={focusSteps} />
      <div ref={stepsRef} />
      <StepsGrid steps={steps} />
      <PassionForm adviceBank={adviceBank} />
    </>
  )
}
