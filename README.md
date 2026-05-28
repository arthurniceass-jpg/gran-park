# Gran Park Estacionamento

Site institucional (landing page) para o Gran Park Estacionamento e Lava-Jato, localizado na Rua da Concordia, 610-A, Sao Jose, Recife/PE.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- shadcn/ui (Button, Dialog, Accordion, Card)
- lucide-react para icones
- Deploy: Vercel

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build de producao

```bash
npm run build
npm start
```

## Deploy na Vercel

1. Faca push do repositorio para o GitHub.
2. Acesse [vercel.com](https://vercel.com) e importe o repositorio.
3. Configure as variaveis de ambiente (veja `.env.local`).
4. Clique em "Deploy".

## Variaveis de ambiente

Copie `.env.local.example` ou crie `.env.local` com:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=558132249237
NEXT_PUBLIC_PHONE_DISPLAY=(81) 3224-9237
NEXT_PUBLIC_INSTAGRAM_URL=https://www.instagram.com/granpark.estacionamento
NEXT_PUBLIC_ADDRESS_STREET=Rua da Concordia, 610-A
NEXT_PUBLIC_ADDRESS_NEIGHBORHOOD=Sao Jose
NEXT_PUBLIC_ADDRESS_CITY=Recife
NEXT_PUBLIC_ADDRESS_STATE=PE
NEXT_PUBLIC_ADDRESS_POSTAL=50020-050
```

## Imagens necessarias

Coloque as imagens na pasta `public/`:

| Arquivo | Dimensao sugerida | Descricao |
|---|---|---|
| `hero.jpg` | 1920x1080 | Foto principal (fachada ou area interna) |
| `og.png` | 1200x630 | Imagem para redes sociais |
| `galeria/01.jpg` a `galeria/08.jpg` | 1200x900 | Fotos do local, vagas, lavagem |
| `favicon.ico` | 32x32 | Icone do navegador |

## Estrutura do projeto

```
app/
  layout.tsx       # Layout raiz com fontes, SEO e JSON-LD
  page.tsx          # Pagina principal
  globals.css       # Estilos globais e tema
  robots.ts         # Configuracao de robots.txt
  sitemap.ts        # Sitemap automatico
components/
  sections/         # Secoes da landing page
  ui/               # Componentes shadcn/ui
data/               # Dados editaveis (servicos, precos, horarios, etc.)
lib/                # Helpers (whatsapp, useInView)
public/             # Imagens e assets estaticos
```
