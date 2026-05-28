# Checklist de personalizacao antes do deploy

## Imagens
- [ ] Adicionar foto principal em `public/hero.jpg` (1920x1080)
- [ ] Adicionar imagem OG em `public/og.png` (1200x630)
- [ ] Adicionar 8 fotos da galeria em `public/galeria/01.jpg` ate `public/galeria/08.jpg` (1200x900)
- [ ] Adicionar favicon em `public/favicon.ico` (32x32)

## Dados do negocio
- [ ] Revisar precos em `data/pricing.ts`
- [ ] Revisar servicos em `data/services.ts`
- [ ] Confirmar horario de funcionamento em `data/hours.ts`
- [ ] Substituir depoimentos por depoimentos reais em `data/testimonials.ts`
- [ ] Revisar perguntas frequentes em `data/faq.ts`

## Configuracao
- [ ] Confirmar numero de WhatsApp em `.env.local`
- [ ] Confirmar endereco completo em `.env.local`
- [ ] Confirmar link do Instagram em `.env.local`
- [ ] Atualizar dominio em `app/sitemap.ts` e `app/robots.ts`
- [ ] Atualizar URL do OG em `app/layout.tsx`

## SEO
- [ ] Revisar title e description em `app/layout.tsx`
- [ ] Revisar dados do JSON-LD em `app/layout.tsx`
- [ ] Configurar dominio personalizado na Vercel

## Final
- [ ] Rodar `npm run build` sem erros
- [ ] Testar todos os links de WhatsApp
- [ ] Testar responsividade em celular
- [ ] Verificar contraste de acessibilidade
- [ ] Testar mapa do Google Maps
