# Portfólio - Desenvolvedor Full Stack

Portfólio moderno com tema dark estilo Dracula, desenvolvido com Next.js 16, Tailwind CSS e configuração via JSON.

## 🚀 Características

- ✨ Design moderno inspirado no tema Dracula do VS Code
- 🎨 Tema dark com cores vibrantes
- 📱 Totalmente responsivo (mobile-first)
- ⚡ Performance otimizada (static export)
- 🎯 Configuração via JSON (sem precisar editar código)
- 🎭 Animações suaves com Framer Motion
- 🔍 SEO otimizado

## 📦 Tecnologias

- **Next.js 16** - Framework React
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **React Icons** - Ícones
- **next-themes** - Gerenciamento de tema

## 🛠️ Instalação

```bash
# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📝 Configuração

Todo o conteúdo do site é configurado através de arquivos JSON em `content/settings/`:

- **business.json** - Informações da marca, contatos e redes sociais
- **general.json** - Configurações gerais, SEO e URL
- **theme.json** - Cores e configurações visuais
- **sections.json** - Conteúdo de todas as seções da página

### Personalizando Cores (Tema Dracula)

As cores padrão do tema Dracula estão definidas em `content/settings/theme.json`:

- **brand**: `#bd93f9` (Roxo principal)
- **accent**: `#ff79c6` (Rosa)
- **accent2**: `#50fa7b` (Verde)
- **background**: `#282a36` (Fundo principal)
- **darkBackground**: `#1e1f29` (Fundo escuro)

## 📂 Estrutura de Diretórios

```
/
├── components/
│   ├── ui/          # Componentes de UI reutilizáveis
│   └── layout/       # Componentes de layout
├── content/
│   └── settings/    # Arquivos JSON de configuração
├── lib/             # Utilitários
├── pages/           # Páginas Next.js
├── public/          # Arquivos estáticos
└── styles/          # Estilos globais
```

## 🎨 Seções da Página

1. **Hero** - Seção principal com título, subtítulo e CTAs
2. **Sobre** - Informações sobre você e suas skills
3. **Habilidades** - Tecnologias e ferramentas que você domina
4. **Projetos** - Projetos em destaque com links e tecnologias
5. **Depoimentos** - Testemunhos de clientes/colegas
6. **CTA Final** - Chamada para ação final

## 🚀 Deploy no Netlify

1. Faça o build do projeto:
```bash
npm run build
```

2. O Next.js já está configurado para export estático (`output: 'export'`)

3. Faça upload da pasta `out` para o Netlify ou conecte seu repositório Git

4. Configure o build command como:
```bash
npm run build
```

5. Configure o publish directory como:
```
out
```

## 📝 Personalizando

### Adicionar Novos Projetos

Edite `content/settings/sections.json` e adicione novos itens em `projects.items`:

```json
{
  "name": "Nome do Projeto",
  "description": "Descrição do projeto",
  "tech": ["React", "Next.js", "TypeScript"],
  "link": "https://demo.com",
  "github": "https://github.com/user/repo"
}
```

### Adicionar Novas Skills

Edite `content/settings/sections.json` e adicione em `about.skills`:

```json
"skills": [
  "React & Next.js",
  "Node.js & Express",
  "Sua nova skill aqui"
]
```

### Alterar Cores

Edite `content/settings/theme.json` e modifique as cores conforme necessário.

## 🎯 Melhores Práticas CRO

- ✅ CTAs no topo (hero) e fundo (cta final)
- ✅ Prova social antes da última CTA
- ✅ Headlines orientadas a benefícios
- ✅ Microcopy acionável
- ✅ Contraste visual forte nos CTAs
- ✅ Seções curtas e diretas
- ✅ Mobile-first sempre

## 📄 Licença

Este projeto está sob a licença MIT.
