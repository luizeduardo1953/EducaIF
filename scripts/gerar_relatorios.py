"""Gera os PDFs acadêmicos a partir de capturas e arquivos reais do EducaIF."""
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
from xml.sax.saxutils import escape
from io import BytesIO
import json, hashlib, math, textwrap, re, zipfile, sys
from PIL import Image, ImageOps, ImageDraw
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output/pdf'
CAP = OUT / 'capturas'
TMP = ROOT / 'tmp/pdfs'
OUT.mkdir(parents=True, exist_ok=True)
TMP.mkdir(parents=True, exist_ok=True)
NAME = 'Luiz Eduardo Rodrigues do Nascimento'
COURSE = 'Bacharelado em Sistemas de Informação - 8º período'
SUBJECT = 'Tecnologias Aplicadas à Educação'
NOW = datetime.now(ZoneInfo('America/Sao_Paulo'))
STAMP = NOW.strftime('%d/%m/%Y, %H:%M:%S')
DATE = '3 de dezembro de 2026'
REPO = 'https://github.com/luizeduardo1953/EducaIF'
FIGMA = 'https://www.figma.com/design/8qJPZBEegQkyZjQRMALhLu/projeto-escola?node-id=26-2'
NAVY = colors.HexColor('#14283e')
ORANGE = colors.HexColor('#ff8000')
TEXT = colors.HexColor('#303c4c')
GRAY = colors.HexColor('#65758a')
PALE = colors.HexColor('#f3f6fa')
W,H = A4
M = 43
pdfmetrics.registerFont(TTFont('Arial','C:/Windows/Fonts/arial.ttf'))
pdfmetrics.registerFont(TTFont('ArialBold','C:/Windows/Fonts/arialbd.ttf'))
pdfmetrics.registerFont(TTFont('Code','C:/Windows/Fonts/consola.ttf'))
styles = {
 'body': ParagraphStyle('body', fontName='Arial', fontSize=10.3, leading=15.1, textColor=TEXT, spaceAfter=10),
 'small': ParagraphStyle('small', fontName='Arial', fontSize=8.5, leading=12.5, textColor=GRAY),
 'heading': ParagraphStyle('heading', fontName='ArialBold', fontSize=13.5, leading=18, textColor=NAVY),
}
pdfmetrics.registerFontFamily('Arial',normal='Arial',bold='ArialBold',italic='Arial',boldItalic='ArialBold')

def para(c,text,x,y,width=W-2*M,kind='body'):
 p=Paragraph(text,styles[kind]);_,h=p.wrap(width,H);p.drawOn(c,x,y-h);return y-h

def chrome(c,section,title,sub=''):
 c.setFillColor(NAVY);c.rect(0,H-11,W,11,fill=1,stroke=0)
 c.setFillColor(ORANGE);c.setFont('ArialBold',10);c.drawString(M,H-42,'EducaIF')
 c.setFillColor(GRAY);c.setFont('Arial',8);c.drawRightString(W-M,H-42,section.upper())
 c.setFillColor(NAVY);c.setFont('ArialBold',21);c.drawString(M,H-81,title)
 if sub: para(c,escape(sub),M,H-93,kind='small')
 c.setStrokeColor(colors.HexColor('#dfe5ee'));c.line(M,43,W-M,43)
 c.setFont('Arial',7);c.setFillColor(GRAY)
 c.drawString(M,29,NAME);c.drawRightString(W-M,29,f'EducaIF | {c.getPageNumber():02d}')
 c.setFont('Arial',6.5);c.drawString(M,18,f'{SUBJECT} | {STAMP} (Brasília)')
 return H-127

def fit_image(c,path,x,y_top,max_w,max_h):
 img=Image.open(path);iw,ih=img.size;scale=min(max_w/iw,max_h/ih)
 w,h=iw*scale,ih*scale;c.drawImage(ImageReader(img),x+(max_w-w)/2,y_top-h,w,h,mask='auto')
 return w,h

def save_markdown_report(sections):
 text=f'# Relatório - EducaIF\n\n**Aluno:** {NAME}  \n**Curso/turma:** {COURSE}  \n**Disciplina:** {SUBJECT}  \n**Tecnologia:** Next.js, React, TypeScript e CSS  \n**Data:** {DATE}\n\n'
 for heading,body in sections:
  if heading:text+=f'## {heading}\n\n'
  text+=f'{body}\n\n'
 (ROOT/'docs/RELATORIO.md').write_text(text,encoding='utf-8')

def package_source():
 archive=ROOT/'output/EducaIF-Codigo-Fonte.zip'
 with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
  for folder in ['src','tests','docs','scripts']:
   for p in (ROOT/folder).rglob('*'):
    if p.is_file() and '__pycache__' not in p.parts:z.write(p,p.relative_to(ROOT))
  for name in ['README.md','package.json','package-lock.json','tsconfig.json','next.config.ts','next-env.d.ts','.gitignore']:
   z.write(ROOT/name,name)
  z.write(ROOT/'output/Conversa-IA-EducaIF.txt','CONVERSA-IA-EducaIF.txt')
 return archive

sections=[
 ('O que ficou diferente do Figma e por quê', 'O logotipo não ficou exatamente igual ao desenho original. No site, ele foi montado com ícones de livro e formação, como uma alternativa simples para representar a marca dentro do projeto. As imagens genéricas dos cursos também foram substituídas por ilustrações de programação, matemática e gestão. Essa escolha ajudou a diferenciar os cursos visualmente e evitou a necessidade de buscar imagens externas.'),
 ('', 'A home recebeu uma composição própria, com mais destaque para a apresentação do EducaIF e para os botões de acesso aos cursos. A ideia foi facilitar o caminho de quem chega ao site pela primeira vez. Também foram ajustados alguns espaçamentos e tamanhos de texto durante a montagem das páginas. Apesar dessas mudanças, foram mantidas a fonte Montserrat e as cores laranja e azul da guia de estilos.'),
 ('Uma dificuldade e como foi resolvida', 'Uma dificuldade foi organizar o catálogo no celular sem deixar a busca, os filtros e os cartões apertados. No computador, os filtros ficam ao lado da grade de cursos, mas essa disposição ocupa muito espaço em uma tela pequena. A solução foi colocar os cartões em uma única coluna e deixar os filtros dentro de uma área que abre por um botão. O menu principal também passou a ser recolhido no celular. Depois desses ajustes, as páginas foram conferidas em diferentes larguras para verificar se os textos, os botões e os formulários continuavam acessíveis, sem rolagem horizontal.'),
]
save_markdown_report(sections)
c=canvas.Canvas(str(OUT/'EducaIF-Relatorio-1-Lauda.pdf'),pagesize=A4)
c.setTitle('EducaIF - Relatório de uma lauda');c.setAuthor(NAME)
y=chrome(c,'Relatório acadêmico','Relatório do projeto EducaIF','Diferenças em relação ao Figma e dificuldade resolvida')
c.setFillColor(PALE);c.roundRect(M,y-79,W-2*M,79,7,fill=1,stroke=0)
y=para(c,f'<b>{escape(NAME)}</b><br/>{escape(COURSE)}<br/>{escape(SUBJECT)}<br/>Next.js + TypeScript + CSS | {DATE}',M+13,y-11,W-2*M-26,'small')-26
for heading,body in sections:
 if heading:y=para(c,heading,M,y,kind='heading')-5
 y=para(c,escape(body),M,y)-12
assert y>55, f'Relatório ultrapassou a lauda: {y}'
c.save()
if '--somente-relatorio' in sys.argv:
 assert len(PdfReader(OUT/'EducaIF-Relatorio-1-Lauda.pdf').pages)==1
 package_source()
 print('Relatório atualizado: 1 página. Fonte editável e ZIP sincronizados.')
 raise SystemExit(0)

manifest=json.loads((CAP/'manifest.json').read_text(encoding='utf-8'))
c=canvas.Canvas(str(OUT/'EducaIF-Evidencias.pdf'),pagesize=A4)
c.setTitle('EducaIF - Evidências de implementação e responsividade');c.setAuthor(NAME)
# Capa
c.setFillColor(NAVY);c.rect(0,H-320,W,320,fill=1,stroke=0)
c.setFillColor(ORANGE);c.setFont('ArialBold',15);c.drawString(M,H-65,'EducaIF')
c.setFillColor(colors.white);c.setFont('ArialBold',36);c.drawString(M,H-128,'Evidências')
c.drawString(M,H-174,'do projeto')
c.setFont('Arial',13);c.drawString(M,H-215,'Implementação em Next.js e TypeScript')
c.setFillColor(ORANGE);c.rect(M,H-246,68,4,fill=1,stroke=0)
y=H-357
y=para(c,escape(NAME),M,y,kind='heading')-14
y=para(c,escape(COURSE)+'<br/>'+escape(SUBJECT),M,y)-21
y=para(c,'<b>Tecnologia escolhida</b><br/>Next.js (App Router), React, TypeScript e CSS.<br/>Demonstração local, sem banco ou APIs de autenticação.',M,y)-24
y=para(c,'<b>Conteúdo deste documento</b><br/>Seis páginas no computador e no celular; identificação nos prints; arquivos reais das páginas; estrutura do projeto; resultados de testes; registro parcial do uso de IA.',M,y)-22
y=para(c,f'<b>Repositório de destino</b><br/><link href="{REPO}" color="#245d91">{REPO}</link><br/><br/><b>Referência de design</b><br/><link href="{escape(FIGMA)}" color="#245d91">Projeto escola - Figma</link><br/><br/><b>Data das capturas:</b> {DATE}<br/><b>Horário:</b> Brasília (America/Sao_Paulo)',M,y,kind='small')
c.showPage()
# Guia de leitura
y=chrome(c,'Visão geral','O que foi entregue','Capturas realizadas na aplicação local em funcionamento')
y=para(c,'Este documento registra o estado real do projeto. As imagens foram capturadas no navegador e preservadas em sua resolução original. Nas páginas móveis, imagens longas foram divididas em partes consecutivas para permitir a leitura; não houve alteração do conteúdo exibido.',M,y)-17
rows=[('01','Catálogo de cursos','/cursos'),('02','Página do curso','/cursos/introducao-a-programacao'),('03','Sobre e contato','/sobre'),('04','Login','/login'),('05','Cadastro de aluno','/cadastro/aluno'),('06','Cadastro de instrutor','/cadastro/instrutor')]
for no,title,route in rows:
 c.setFillColor(PALE);c.roundRect(M,y-49,W-2*M,49,5,fill=1,stroke=0)
 c.setFillColor(ORANGE);c.setFont('ArialBold',14);c.drawString(M+12,y-25,no)
 y2=para(c,f'<b>{title}</b><br/>{route}',M+49,y-8,W-2*M-60,'small');y-=59
y-=12
y=para(c,'<b>Identificação:</b> o rodapé dos prints exibe o nome completo do autor e a data/hora de Brasília. O horário de cada captura também aparece na legenda do documento.<br/><br/><b>Computador:</b> janela de 1440 × 1000 px, com captura de página inteira.<br/><b>Celular:</b> janela de 390 × 844 px, com captura de página inteira.<br/><br/><b>Ambiente:</b> arquivos estáticos da pasta out servidos localmente. Este documento não comprova hospedagem pública nem publicação no GitHub.',M,y,kind='small')
c.showPage()

for no,title,route in rows:
 slug=next(m['slug'] for m in manifest if m['route']==route)
 desktop=next(m for m in manifest if m['slug']==slug and m['mode']=='desktop')
 mobile=next(m for m in manifest if m['slug']==slug and m['mode']=='mobile')
 y=chrome(c,'Páginas / computador',f'{no} | {title}',route+' | 1440 px | página inteira')
 image_path=CAP/desktop['file']
 fit_image(c,image_path,M,y,W-2*M,555)
 identity=desktop['identification'].split('Nascimento · ')[-1]
 para(c,f'<b>Captura real:</b> {escape(identity)} (Brasília).<br/>A imagem completa mantém a identificação no rodapé. Amplie o PDF para ler detalhes.',M,104,kind='small')
 c.showPage()
 img=Image.open(CAP/mobile['file']);iw,ih=img.size
 col_width=(W-2*M-18)/2
 pixels_per_strip=int(575/(col_width/iw))
 total=math.ceil(ih/pixels_per_strip)
 for group in range(math.ceil(total/2)):
  y=chrome(c,'Páginas / celular',f'{no} | {title}',f'{route} | 390 px | partes consecutivas {group*2+1}-{min(total,group*2+2)} de {total}')
  for slot in range(2):
   part=group*2+slot
   if part>=total:continue
   top=part*pixels_per_strip;bottom=min(ih,top+pixels_per_strip)
   crop=img.crop((0,top,iw,bottom))
   x=M+slot*(col_width+18)
   c.setFillColor(GRAY);c.setFont('Arial',8);c.drawString(x,y,f'Parte {part+1} | pixels {top}-{bottom}')
   draw_h=crop.height*col_width/iw
   c.drawImage(ImageReader(crop),x,y-12-draw_h,col_width,draw_h)
  para(c,f'<b>Captura real:</b> {escape(mobile["identification"].split("Nascimento · ")[-1])} (Brasília).<br/>Recortes sequenciais do mesmo print, sem excluir trechos da página.',M,91,kind='small')
  c.showPage()

# Busca funcional
y=chrome(c,'Funcionamento','Busca sem acentos','Busca por “matematica” retorna Matemática básica')
fit_image(c,CAP/'busca-funcionando.jpg',M,y,W-2*M,575)
para(c,'O termo digitado foi “matematica”. O contador e o cartão exibidos no print mostram um curso disponível. A busca, os filtros e a ordenação são implementados no componente Catalog.',M,104,kind='small');c.showPage()

# Estrutura do projeto
y=chrome(c,'Como foi feito','Estrutura dos arquivos','Listagem real da pasta src; arquivos do projeto acompanham a entrega')
tree=(OUT/'fontes/estrutura.txt').read_text(encoding='utf-8-sig').strip().splitlines()
c.setFillColor(PALE);c.roundRect(M,y-535,W-2*M,535,6,fill=1,stroke=0)
c.setFont('Code',8);c.setFillColor(TEXT)
for line in tree:
 c.drawString(M+13,y-20,line.replace('\\','/'));y-=14
para(c,'As páginas estão em src/app. Header e Footer ficam em components/layout; formulários, cartões e catálogo têm componentes próprios. Os cursos ficam em data/courses.ts e os usuários prontos em data/demo-users.ts. A sessão temporária é tratada em lib/demo-session.ts.',M,120,kind='small');c.showPage()

source_entries=[
 ('Catálogo','src/app/cursos/page.tsx'),
 ('Página do curso','src/app/cursos/[slug]/page.tsx'),
 ('Sobre e contato','src/app/sobre/page.tsx'),
 ('Login','src/app/login/page.tsx'),
 ('Cadastro de aluno','src/app/cadastro/aluno/page.tsx'),
 ('Cadastro de instrutor','src/app/cadastro/instrutor/page.tsx'),
 ('Layout compartilhado','src/app/layout.tsx'),
 ('Catálogo: busca e filtros','src/components/courses/catalog.tsx'),
 ('Formulários de acesso','src/components/forms/auth-form.tsx'),
 ('Usuários de demonstração','src/data/demo-users.ts'),
 ('Sessão local temporária','src/lib/demo-session.ts'),
]
file_manifest=[]
for title,relative in source_entries:
 raw=(ROOT/relative).read_text(encoding='utf-8')
 digest=hashlib.sha256(raw.encode()).hexdigest()
 file_manifest.append({'file':relative,'sha256':digest,'lines':len(raw.splitlines())})
 rendered=[]
 for number,line in enumerate(raw.splitlines(),1):
  parts=textwrap.wrap(line.expandtabs(2),width=101,replace_whitespace=False,drop_whitespace=False) or ['']
  for j,part in enumerate(parts):rendered.append((f'{number:03d}' if j==0 else '   ',part))
 for offset in range(0,len(rendered),55):
  chunk=rendered[offset:offset+55]
  start=chunk[0][0].strip() or 'continuação'
  y=chrome(c,'Como foi feito / código',title,relative)
  para(c,f'Arquivo real do projeto | {len(raw.splitlines())} linhas | extraído em {STAMP}.',M,y+3,kind='small')
  y-=26
  c.setFillColor(PALE);c.roundRect(M,y-572,W-2*M,572,5,fill=1,stroke=0)
  for number,line in chunk:
   c.setFont('Code',7.6);c.setFillColor(GRAY);c.drawString(M+8,y-16,number)
   c.setFillColor(TEXT);c.drawString(M+30,y-16,line);y-=10
  para(c,f'SHA-256: {digest[:32]}<br/>{digest[32:]}<br/>Listagem do arquivo, não captura de um editor. Linhas longas foram quebradas para leitura.',M,92,kind='small');c.showPage()
(OUT/'fontes/arquivos-verificados.json').write_text(json.dumps(file_manifest,indent=2,ensure_ascii=False),encoding='utf-8')

# Testes e processo
y=chrome(c,'Verificação','Resultados dos testes','Saídas reais do terminal preservadas junto aos PDFs')
for title,filename in [('TypeScript','verificacao-typescript.txt'),('Fluxos locais','testes-unitarios.txt')]:
 y=para(c,title,M,y,kind='heading')-9
 raw=(OUT/'fontes'/filename).read_text(encoding='utf-8-sig',errors='replace')
 raw=re.sub(r'\x1b\[[0-9;]*m','',raw)
 for line in raw.strip().splitlines():
  line=line.replace('✔','OK ').replace('ℹ','').strip()
  if not line:continue
  for part in textwrap.wrap(line,95):
   y=para(c,escape(part),M,y,kind='small')-2
 y-=15
y=para(c,'Os testes verificam as contas de demonstração, senha incorreta, cadastro temporário, e-mail repetido, saída da conta e matrícula sem duplicidade. Também conferem que o instrutor não recebe matrículas de aluno. Os testes estão em tests/demo-session.test.ts.',M,y)-12
para(c,'No navegador, a versão estática foi testada com os dois perfis, cadastro, matrícula, atualização da página, logout, busca e contato simulado. O sessionStorage mantém os dados somente durante a sessão da aba. Nenhuma API ou banco é necessário; o contato não guarda mensagens.',M,y,kind='small');c.showPage()

quotes=[
 ('Pedido do autor', '“faça as páginas dentro da minhas pasta EducaIF, nada muito robusto, faça com next, faça a separação completa dos arquivos headers, etc”'),
 ('Restrição de tecnologia', '“não vamos fazer nada com wordpress e vou enviar para o github”'),
 ('Pedido de simplificação do autor', '“o sqlite não é necessário, crie tudo local, usuarios locias para tirar a complexidade, o foco do trabalho é a interface essa parte da parmanencia de dados não é interessante, crie também no readme os usuarios criados”'),
 ('Ajuste realizado', 'O banco e as rotas de API foram retirados. As contas prontas passaram para data/demo-users.ts e o acesso passou a funcionar na sessão temporária da aba. As credenciais foram documentadas no README.'),
 ('Identificação fornecida pelo autor', '“Luiz Eduardo Rodrigues do Nascimento, Bacharelado em Sistemas de Informação 8° Período, Tecnologias aplicadas a educação”'),
]
transcript='# Registro parcial da construção com IA\n\nSeleção transcrita desta conversa. Não é uma exportação integral nem um histórico de edições manuais.\n\n'
y=chrome(c,'Construção com IA','Pedidos e ajustes documentados','Registro parcial e fiel desta conversa; não é uma exportação integral')
for title,quote in quotes:
 y=para(c,title,M,y,kind='heading')-6
 y=para(c,escape(quote),M,y)-17
 transcript+=f'## {title}\n\n{quote}\n\n'
y=para(c,'O autor definiu a referência do Figma, o uso de Next.js, a separação dos componentes, o destino GitHub e sua identificação. A geração do código, os ajustes de implementação e a execução dos testes foram realizados com apoio da IA.',M,y)-13
para(c,'O arquivo CONVERSA-IA-EducaIF.txt, incluído no ZIP de código, foi extraído do histórico real do chat pelo aplicativo. Ele preserva o pedido original, respostas visíveis da IA, alterações de código e verificações. Metadados internos e navegação foram omitidos. Uma saída longa de CSS foi truncada na fonte; o arquivo completo está no projeto.',M,y,kind='small')
c.showPage()

y=chrome(c,'Construção com IA','Acesso local simplificado','Usuários prontos e navegação sem servidor de autenticação')
y=para(c,'O autor pediu que o foco permanecesse na interface. A versão atual compara os dados informados com as contas de demonstração e as contas criadas na própria aba. O trecho abaixo vem do arquivo real da sessão local.',M,y)-20
session_source=(ROOT/'src/lib/demo-session.ts').read_text(encoding='utf-8')
patch=session_source[session_source.index('export function login('):session_source.index('\nexport function register(')].strip()
c.setFillColor(PALE);c.roundRect(M,y-192,W-2*M,192,6,fill=1,stroke=0)
c.setFont('Code',8);c.setFillColor(TEXT)
for line in patch.splitlines():c.drawString(M+12,y-22,line);y-=13
y-=48
y=para(c,'<b>Arquivo:</b> src/lib/demo-session.ts<br/><b>Contas prontas:</b> aluno@educaif.local / aluno123 e instrutor@educaif.local / instrutor123.<br/><b>Funcionamento:</b> apenas uma demonstração na aba, com credenciais públicas no README. Não representa autenticação real.',M,y)-18
para(c,'Este recorte mostra o código real ajustado com IA. O histórico textual e os arquivos completos acompanham a entrega.',M,y,kind='small')
c.showPage()

y=chrome(c,'Identificação e limites','Referências e arquivos da entrega','O que os documentos comprovam e o que precisa acompanhar o envio')
for heading,body in [
 ('Design de referência',f'<link href="{escape(FIGMA)}" color="#245d91">Projeto escola - Figma</link>. Wireframes e guia de estilos consultados na construção. O relatório de uma lauda descreve as adaptações.'),
 ('Código do projeto',f'Repositório de destino: <link href="{REPO}" color="#245d91">{REPO}</link>. O remoto está configurado; a captura local não comprova push ou hospedagem pública. Um ZIP de código-fonte acompanha os documentos, sem dependências, banco de dados ou segredos.'),
 ('Documentos', 'EducaIF-Evidencias.pdf: capturas e processo de construção. EducaIF-Relatorio-1-Lauda.pdf: diferenças em relação ao Figma e dificuldade resolvida. CONVERSA-IA-EducaIF.txt: exportação textual do histórico de construção, incluída no ZIP. Os prints originais, horários e hashes ficam preservados na pasta de evidências.'),
 ('Limites funcionais', 'Os três cursos têm descrições e tópicos curriculares preenchidos. Instrutores, acesso e conteúdos são demonstrativos. A versão não inclui videoaulas, certificados, pagamentos ou publicação de cursos pelo instrutor. O contato apenas simula o envio, sem guardar mensagens. Cadastros e matrículas de teste são descartados ao fechar a aba.'),
 ('Antes de enviar', 'Confira os documentos e envie os dois PDFs junto do ZIP pelo Classroom conforme o enunciado. O ZIP contém os arquivos do projeto e a exportação textual do histórico com IA. Se optar pelo GitHub, faça o push e verifique se o link está acessível.'),
]:
 y=para(c,heading,M,y,kind='heading')-7
 y=para(c,body,M,y)-20
c.save()
(ROOT/'docs/CONVERSA-IA-REGISTRO-PARCIAL.md').write_text(transcript,encoding='utf-8')
(ROOT/'docs/EVIDENCIAS.md').write_text(f'''# Evidências acadêmicas - EducaIF

Aluno: {NAME}
Curso/turma: {COURSE}
Disciplina: {SUBJECT}

## Arquivos prontos

- output/pdf/EducaIF-Evidencias.pdf: capturas reais e processo de construção.
- output/pdf/EducaIF-Relatorio-1-Lauda.pdf: relatório diagramado em uma página.
- output/EducaIF-Codigo-Fonte.zip: código sem dependências e sem banco de dados.
- output/Conversa-IA-EducaIF.txt: histórico textual da etapa de implementação, também incluído no ZIP.

As seis páginas foram capturadas com larguras de 1440 e 390 pixels. Os prints inteiros e os horários estão em output/pdf/capturas. As imagens móveis longas foram divididas em partes consecutivas no PDF para facilitar a leitura. Nome completo, data e hora estão visíveis no rodapé das imagens.

O PDF inclui listagens reais das páginas, estrutura de arquivos e resultados dos testes. O histórico de IA preserva mensagens visíveis e alterações do código, sem raciocínio privado nem metadados internos. A fonte truncou uma saída longa de CSS; o arquivo completo acompanha o código.

A captura local não comprova hospedagem pública nem push no GitHub. Antes de enviar, confira os dois PDFs e o ZIP. Se usar o repositório em vez do ZIP, publique o código e confirme o acesso ao link.
''',encoding='utf-8')

# Pacote de código separado dos dados locais e das dependências.
archive=package_source()

report=PdfReader(OUT/'EducaIF-Relatorio-1-Lauda.pdf')
evidence=PdfReader(OUT/'EducaIF-Evidencias.pdf')
assert len(report.pages)==1
assert len(manifest)==12
assert all(NAME in m['identification'] and re.search(r'\d{2}/\d{2}/\d{4}',m['identification']) for m in manifest)
assert all(p.extract_text().strip() for p in evidence.pages)
print(json.dumps({'relatorio_paginas':len(report.pages),'evidencias_paginas':len(evidence.pages),'capturas':len(manifest),'codigo_zip':str(archive),'gerado_em':STAMP},ensure_ascii=False))
