# Site — Carla Lima · Storymaker

Página única (link na bio) feita com **Vite + React + TypeScript + Tailwind CSS 4**.
É um site estático: sem back-end, todo o contato vai para o WhatsApp.

Desenho de referência: https://claude.ai/artifact/YUgzvaejbEw2nPeKTuM2BD

## Rodar no computador

Precisa do Node 20 ou mais novo.

```bash
npm install
npm run dev       # abre em http://localhost:5180
```

```bash
npm run build     # checa os tipos e gera a pasta dist/
npm run preview   # serve a versão de produção para testar
```

## Estrutura

```
src/
  content.ts          ← TODO o conteúdo: contato, pacotes, preços, vídeos, depoimentos
  lib/whatsapp.ts     ← links do WhatsApp com mensagem pronta
  lib/animacao.ts     ← animações de entrada ao rolar e menu
  index.css           ← cores e fontes da marca (tema do Tailwind)
  components/
    Cabecalho.tsx     ← menu fixo (some ao descer, volta ao subir)
    Topo.tsx          ← título + showreel
    FaixaEventos.tsx  ← faixa vinho com os tipos de evento
    Trabalhos.tsx     ← 4 vídeos verticais
    ComoFunciona.tsx  ← antes, durante e depois
    Sobre.tsx         ← "Prazer, Carla Lima"
    Pacotes.tsx       ← pacotes com botão "Quero esse"
    Depoimentos.tsx   ← só aparece quando houver depoimentos
    ChamadaFinal.tsx  ← chamada final + rodapé
    CardVideo.tsx     ← card de vídeo 9:16
    Secao.tsx         ← título de seção e container padrão
    Icones.tsx        ← ícones em SVG
    BotaoFlutuante.tsx← botão do WhatsApp no celular
  assets/             ← monograma, foto e textura de papel (WebP)
public/               ← favicon, imagem de compartilhamento e vídeos
```

## Atualizar o conteúdo

Quase tudo se muda em **`src/content.ts`**:

- **Preços e pacotes:** listas `pacotes` e `avulsos`, e `anoDosValores`
- **Depoimentos:** adicione itens em `depoimentos`. A seção aparece sozinha quando houver pelo menos um. Use falas reais, com autorização.
- **WhatsApp e Instagram:** objeto `contato`
- **Mensagens prontas do WhatsApp:** `src/lib/whatsapp.ts`

## Adicionar os vídeos

1. Comprima o vídeo (vertical, 720 px de largura costuma bastar):

   ```bash
   ffmpeg -i original.mov -vf "scale=720:-2" -c:v libx264 -preset veryfast -crf 26 \
     -c:a aac -b:a 96k -movflags +faststart showreel.mp4
   ```

2. Salve em `public/videos/` (ex.: `public/videos/showreel.mp4`).
3. Em `content.ts`, preencha o campo `video` (ex.: `video: '/videos/showreel.mp4'`). Opcional: `poster` com uma imagem de capa.

Os vídeos só carregam quando a pessoa aperta o play, então não pesam na abertura da página.
Se os arquivos ficarem grandes demais (muitos MB), vale hospedar em um serviço de vídeo e colocar o link no mesmo campo.

## Publicar

1. Suba o projeto para um repositório no GitHub.
2. Na Vercel (ou Netlify / Cloudflare Pages), importe o repositório. A plataforma reconhece o Vite:
   - Build: `npm run build`
   - Pasta de saída: `dist`
3. Cada `git push` publica a nova versão automaticamente.
4. Domínio: registre um `.com.br` no Registro.br e aponte para a hospedagem (a plataforma mostra os registros DNS).

## Antes de publicar

- [ ] Showreel em `public/videos/` e no `showreel` do `content.ts`
- [ ] 4 vídeos de eventos (com autorização dos clientes)
- [ ] Foto da Carla em alta resolução no lugar de `src/assets/foto-carla.webp`
- [ ] Depoimentos reais (opcional; a seção fica escondida até lá)
- [ ] Conferir preços do ano em `content.ts`

Enquanto não houver vídeo, cada card mostra "Vídeo em breve".

## Animações

- Para animar a entrada de um elemento ao rolar, coloque `data-revelar` nele. Para entrar em sequência, use `style={atraso(120)}` (de `src/lib/animacao.ts`).
- O visual das animações fica no fim de `src/index.css`.
- Quem ativa "reduzir movimento" no celular ou computador vê o site sem animações.
