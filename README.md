# Cactos Digital - Site de Consultoria em Transformação Digital

Site institucional da Cactos Digital, consultoria especializada em transformação digital responsável.

## 🚀 Tecnologias Utilizadas

- **Frontend**: Next.js 14 com exportação estática
- **UI**: shadcn/ui + TailwindCSS
- **Backend**: PHP para formulários
- **Deploy**: DreamHost (pasta `/out`)

## 📁 Estrutura do Projeto

```
CactosDigital/
├── src/
│   ├── components/          # Componentes React
│   │   ├── ui/             # Componentes shadcn/ui
│   │   └── layout/         # Header, Footer, Layout
│   ├── pages/              # Páginas Next.js
│   ├── styles/             # CSS e Tailwind
│   └── lib/                # Utilitários
├── api/                    # Endpoints PHP
├── public/                 # Assets estáticos
├── out/                    # Build estático (deploy)
└── config/                 # Configurações
```

## 🎯 Páginas Implementadas

1. **Home** (`/`) - Página inicial com hero section e CTAs
2. **Sobre** (`/sobre`) - Apresentação da consultoria e filosofia
3. **Serviços** (`/servicos`) - Categorias de serviços oferecidos
4. **Metodologia** (`/metodologia`) - Processo de trabalho estruturado
5. **Casos de Uso** (`/casos-de-uso`) - Cenários de transformação
6. **Quem Atendemos** (`/quem-atendemos`) - Perfil de cliente ideal
7. **Contato** (`/contato`) - Formulário de contato
8. **Agende** (`/agende`) - Página de conversão para consultoria

## 🛠️ Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build CSS
npm run build:css

# Build completo
npm run build

# Deploy (build + export)
npm run deploy
```

## 📧 Formulários

- **Contato**: `/api/contato.php`
- **Agendamento**: `/api/agendamento.php`

Os formulários enviam e-mails para `contato@cactosdigital.com` e geram logs locais.

## 🚀 Deploy

1. Execute `npm run deploy`
2. Faça upload da pasta `/out` para `public_html/` no DreamHost
3. Configure os endpoints PHP no servidor

## 🎨 Design System

- **Cores**: Sistema de cores do shadcn/ui
- **Tipografia**: Inter (via TailwindCSS)
- **Componentes**: shadcn/ui + customizações
- **Responsividade**: Mobile-first approach

## 📱 SEO

- Meta tags otimizadas
- Sitemap.xml
- Robots.txt
- Estrutura semântica
- Performance otimizada

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env.local` se necessário:
```
NEXT_PUBLIC_SITE_URL=https://cactosdigital.com
```

### Configuração do Email
Edite os arquivos PHP em `/api/` para configurar:
- Destinatário dos e-mails
- Configurações SMTP (se necessário)
- Validações adicionais

## 📊 Performance

- Build estático para máxima velocidade
- CSS minificado
- Imagens otimizadas
- Lazy loading
- Bundle otimizado

## 🎯 Próximos Passos

1. Configurar domínio e SSL
2. Implementar analytics
3. Adicionar blog (se necessário)
4. Integrar CRM
5. Implementar chat online

---

**Desenvolvido com ❤️ para Cactos Digital**
