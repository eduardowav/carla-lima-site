import { Topo } from './components/Topo'
import { FaixaEventos } from './components/FaixaEventos'
import { Trabalhos } from './components/Trabalhos'
import { ComoFunciona } from './components/ComoFunciona'
import { Sobre } from './components/Sobre'
import { Pacotes } from './components/Pacotes'
import { Depoimentos } from './components/Depoimentos'
import { ChamadaFinal } from './components/ChamadaFinal'

export default function App() {
  return (
    <>
      <Topo />
      <main>
        <FaixaEventos />
        <Trabalhos />
        <ComoFunciona />
        <Sobre />
        <Pacotes />
        <Depoimentos />
      </main>
      <ChamadaFinal />
    </>
  )
}
