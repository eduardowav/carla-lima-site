import { depoimentos } from '../content'
import { Container, TituloSecao } from './Secao'

/** Só aparece quando houver depoimentos em content.ts. */
export function Depoimentos() {
  if (depoimentos.length === 0) return null

  return (
    <section aria-labelledby="titulo-depoimentos" className="bg-areia py-16 lg:py-28">
      <Container className="flex flex-col gap-10">
        <TituloSecao rotulo="O que dizem" id="titulo-depoimentos">
          Quem já <i className="font-normal">viveu a festa.</i>
        </TituloSecao>
        <div className="grid gap-5 md:grid-cols-2">
          {depoimentos.map((d) => (
            <blockquote key={d.nome + d.texto} className="m-0 flex flex-col gap-5 rounded-[28px] bg-creme-claro p-8">
              <p className="m-0 font-serif text-[28px] leading-tight text-vinho italic">“{d.texto}”</p>
              <footer className="text-[15px] text-texto-suave">
                {d.nome} · {d.evento}
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  )
}
