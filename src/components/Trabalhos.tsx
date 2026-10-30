import { trabalhos } from '../content'
import { CardVideo } from './CardVideo'
import { Container, TituloSecao } from './Secao'

export function Trabalhos() {
  return (
    <section id="trabalhos" aria-labelledby="titulo-trabalhos" className="py-16 lg:py-28">
      <Container className="flex flex-col gap-10">
        <TituloSecao rotulo="Trabalhos" id="titulo-trabalhos">
          Cada evento, <i className="font-normal">uma história contada ao vivo.</i>
        </TituloSecao>
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {trabalhos.map((video, i) => (
            <CardVideo key={video.titulo} video={video} variante={i % 2 === 0 ? 'vinho' : 'rosado'} />
          ))}
        </div>
      </Container>
    </section>
  )
}
