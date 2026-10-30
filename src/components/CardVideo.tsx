import type { Video } from '../content'
import { IconePlay } from './Icones'

type Props = {
  video: Video
  variante?: 'vinho' | 'rosado'
}

/**
 * Card vertical 9:16. Com `video.video`, toca o arquivo (carrega só ao dar play);
 * sem vídeo, mostra um espaço reservado discreto.
 */
export function CardVideo({ video, variante = 'vinho' }: Props) {
  const escuro = variante === 'vinho'

  return (
    <figure className="m-0 flex flex-col gap-3">
      {video.video ? (
        <video
          className="aspect-[9/16] w-full rounded-3xl bg-vinho-escuro object-cover"
          src={video.video}
          poster={video.poster}
          controls
          playsInline
          preload="none"
          aria-label={`${video.titulo} — ${video.legenda}`}
        />
      ) : (
        <div
          className={`relative flex aspect-[9/16] items-center justify-center rounded-3xl ${escuro ? 'bg-vinho' : 'bg-rosado'}`}
        >
          <span
            className={`flex size-14 items-center justify-center rounded-full ${escuro ? 'bg-creme/90 text-vinho' : 'bg-vinho text-creme'}`}
          >
            <IconePlay />
          </span>
          <span
            className={`absolute bottom-3.5 left-3.5 font-mono text-xs ${escuro ? 'text-rosado' : 'text-vinho'}`}
          >
            Vídeo em breve
          </span>
        </div>
      )}
      <figcaption className="flex flex-col">
        <b className="font-semibold">{video.titulo}</b>
        <span className="text-sm text-texto-suave">{video.legenda}</span>
      </figcaption>
    </figure>
  )
}
