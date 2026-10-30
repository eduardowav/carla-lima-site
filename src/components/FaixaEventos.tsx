import { Fragment } from 'react'
import { tiposDeEvento } from '../content'

export function FaixaEventos() {
  return (
    <div className="bg-vinho px-5 py-5 text-creme">
      <p className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-x-5 gap-y-2.5 font-serif text-[clamp(1.25rem,2vw,1.6rem)] leading-tight italic">
        {tiposDeEvento.map((tipo, i) => (
          <Fragment key={tipo}>
            {i > 0 && (
              <span aria-hidden="true" className="text-rosado">
                ✦
              </span>
            )}
            <span>{tipo}</span>
          </Fragment>
        ))}
      </p>
    </div>
  )
}
