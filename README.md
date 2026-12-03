# EducaIF

Projeto acadêmico com **Next.js, React, TypeScript e CSS**, baseado no [Figma](https://www.figma.com/design/8qJPZBEegQkyZjQRMALhLu/projeto-escola?node-id=26-2). O foco é a interface e a navegação entre as páginas.

## Executar

Requer Node.js 22.13 ou superior e npm.

```bash
npm install
npm run dev
```

Abra [http://127.0.0.1:3000](http://127.0.0.1:3000). Não é necessário configurar banco, API ou arquivo de ambiente.

## Usuários de demonstração

As duas contas abaixo já estão prontas para testar o login:

| Perfil | Nome | E-mail | Senha |
| --- | --- | --- | --- |
| Aluno | Luiz Eduardo Rodrigues do Nascimento | `aluno@educaif.local` | `aluno123` |
| Instrutor | Ana Souza | `instrutor@educaif.local` | `instrutor123` |

## Páginas

| Página | Endereço | Arquivo |
| --- | --- | --- |
| Home | `/` | `src/app/page.tsx` |
| Catálogo | `/cursos` | `src/app/cursos/page.tsx` |
| Página do curso | `/cursos/introducao-a-programacao` | `src/app/cursos/[slug]/page.tsx` |
| Sobre/contato | `/sobre` | `src/app/sobre/page.tsx` |
| Login | `/login` | `src/app/login/page.tsx` |
| Cadastro de aluno | `/cadastro/aluno` | `src/app/cadastro/aluno/page.tsx` |
| Cadastro de instrutor | `/cadastro/instrutor` | `src/app/cadastro/instrutor/page.tsx` |
| Minha conta | `/minha-conta` | `src/app/minha-conta/page.tsx` |

O catálogo possui três cursos com módulos preenchidos: Introdução à programação, Matemática básica e Gestão de projetos. Cada cartão abre sua própria página de detalhes.

## Organização dos arquivos

```text
src/
  app/                  # Páginas e layout global
  components/
    layout/             # Header e Footer
    ui/                 # Logo
    courses/            # Catálogo, cartões, arte e matrícula
    forms/              # Login, cadastros e contato
    account/            # Tela de conta e saída
  data/
    courses.ts          # Conteúdo dos cursos
    demo-users.ts       # Contas de aluno e instrutor
  lib/demo-session.ts   # Acesso e matrículas temporários na aba
tests/                  # Verificação dos fluxos locais
docs/                   # Relatório e orientações da entrega
```

## O que funciona

- Busca sem diferenciar acentos, filtros por área/nível e ordenação.
- Login com os usuários prontos ou com contas cadastradas na aba.
- Cadastros separados de aluno e instrutor, confirmação de senha e aviso de e-mail repetido.
- Conta de aluno com demonstração de matrícula e lista dos cursos escolhidos.
- Conta de instrutor com apresentação do perfil.
- Menu móvel, módulos expansíveis e telas responsivas.
- Fonte Montserrat incluída no projeto, sem depender de Google Fonts durante o uso.
- Rodapé com nome completo, data e hora de Brasília.
