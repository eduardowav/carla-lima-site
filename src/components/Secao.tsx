import type { ReactNode } from 'react'

type TituloProps = {
  rotulo: string
  children: ReactNode
  claro?: boolean
  id?: string
}

/** Rótulo pequeno em caixa alta + título em serifa, padrão de todas as seções. */
export function TituloSecao({ rotulo, children, claro = false, id }: TituloProps) {
  return (
    <div className="flex max-w-2xl flex-col gap-3.5">
      <span className={`font-mono text-sm tracking-[0.22em] uppercase ${claro ? 'text-rosado' : 'text-vinho-suave'}`}>
        {rotulo}
      </span>
      <h2
        id={id}
        className={`font-serif text-[clamp(2.4rem,4.4vw,4rem)] leading-none font-medium ${claro ? 'text-creme' : 'text-vinho'}`}
      >
        {children}
      </h2>
    </div>
  )
}

/** Container centralizado com as margens padrão do site. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-16 ${className}`}>{children}</div>
}
