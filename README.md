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

As contas estão em `src/data/demo-users.ts`. São dados fictícios de demonstração, com senhas públicas, e não representam um sistema de autenticação real.

Você também pode cadastrar outro aluno ou instrutor pelos formulários. Esses cadastros, o acesso atual e as matrículas ficam apenas no **sessionStorage da aba**. Continuam disponíveis ao navegar ou atualizar a página, mas são descartados ao fechar a aba. Não há SQLite, cookies de autenticação, servidor de usuários ou persistência em disco pela aplicação. Para reiniciar a demonstração na mesma aba, use o console do navegador:

```js
sessionStorage.removeItem("educaif-demo");
location.reload();
```

Use dados fictícios nos formulários. O contato apenas mostra uma confirmação de envio simulado: não salva mensagens nem envia e-mail.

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

Os instrutores e conteúdos são demonstrativos. Não há videoaulas, emissão de certificados, pagamentos ou editor de cursos.

## Conferir e exportar

```bash
npm test
npm run typecheck
npm run build
```

O build gera a pasta **`out/`**, com HTML, CSS e JavaScript. Ela pode ser publicada em uma hospedagem de sites estáticos, sem servidor de banco de dados. Para testar essa pasta, execute `npx serve out` e abra o endereço informado. Para GitHub Pages em um subdiretório de repositório, configure o `basePath` correspondente antes de gerar o build.

Para abrir a prévia no celular, conecte o computador e o celular ao mesmo Wi-Fi. Pare o servidor atual e execute:

```bash
npx next dev --hostname 0.0.0.0
```

No Windows, use `ipconfig` para encontrar o IPv4 do computador e abra no celular `http://IP-DO-COMPUTADOR:3000`.

## Entrega acadêmica

Os PDFs ficam em `output/pdf`: evidências das seis páginas no computador e celular e relatório de uma lauda. O arquivo `output/EducaIF-Codigo-Fonte.zip` contém o código e o histórico textual da construção com IA. A versão atual usa apenas demonstração local; o histórico preserva também etapas anteriores do desenvolvimento.

Repositório de destino: [luizeduardo1953/EducaIF](https://github.com/luizeduardo1953/EducaIF).

```bash
git add .
git commit -m "Simplifica EducaIF para demonstração local"
git push -u origin main
```
