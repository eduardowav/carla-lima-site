import { passos } from '../content'
import { Container, TituloSecao } from './Secao'

export function ComoFunciona() {
  return (
    <section aria-labelledby="titulo-como-funciona" className="bg-areia py-16 lg:py-28">
      <Container className="flex flex-col gap-11">
        <TituloSecao rotulo="Como funciona" id="titulo-como-funciona">
          Antes, durante <i className="font-normal">e depois.</i>
        </TituloSecao>
        <ol className="m-0 grid list-none gap-8 p-0 md:grid-cols-3 lg:gap-12">
          {passos.map((passo, i) => (
            <li key={passo.titulo} className="flex flex-col gap-3 border-t-[1.5px] border-vinho/30 pt-5">
              <span className="font-serif text-[56px] leading-[0.8] text-vinho-suave italic" aria-hidden="true">
                {i + 1}
              </span>
              <b className="text-xl font-semibold text-vinho">{passo.titulo}</b>
              <span className="text-texto">{passo.texto}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
