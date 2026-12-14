import {fields,points,ticket,priority,duration} from './domain.js'

// Conteúdo PDF em ASCII. A codificação hexadecimal impede que texto livre vire sintaxe PDF.
const hex=n=>n.toString(16).padStart(2,'0')
const special='€\0‚ƒ„…†‡ˆ‰Š‹Œ\0Ž\0\0‘’“”•–—˜™š›œ\0žŸ'
function winAnsi(text){
 let encoded=''
 for(const ch of text){
  const n=ch.codePointAt(0)
  if(n>=32&&n<=126||n>=160&&n<=255)encoded+=hex(n)
  else if(special.includes(ch))encoded+=hex(128+special.indexOf(ch))
  else return null
 }
 return encoded
}

// Nomes e trechos fora do alfabeto das fontes PDF padrão usam a fonte local.
function imageLine(text,x,y,size,bold){
 const canvas=document.createElement('canvas')
 canvas.width=1536
 canvas.height=Math.ceil(size*5)
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='white'
 ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.fillStyle='#201d34'
 ctx.font=(bold?'bold ':'')+size*3+'px Arial, sans-serif'
 ctx.fillText(text,0,size*3.5,canvas.width)
 const data=Array.from(atob(canvas.toDataURL('image/jpeg',0.97).split(',')[1]),c=>hex(c.charCodeAt(0))).join('')
 return 'q 512 0 0 '+(canvas.height/3).toFixed(2)+' '+x+' '+(y-size/2)+' cm BI /W 1536 /H '+canvas.height+' /CS /RGB /BPC 8 /F [/AHx /DCT] ID\n'+data+'>\nEI Q\n'
}
const ink='0.12 0.11 0.21',purple='0.37 0.17 0.78',muted='0.31 0.32 0.41'
function line(text,x,y,size=11,bold=false,color=ink){
 const encoded=winAnsi(text)
 if(encoded===null)return imageLine(text,x,y,size,bold)
 return 'BT '+color+' rg /'+(bold?'B':'R')+' '+size+' Tf '+x+' '+y+' Td <'+encoded+'> Tj ET\n'
}

function wrap(ctx,text,size,bold){
 ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif'
 const rows=[]
 for(const paragraph of text.normalize('NFC').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/g,' ').split('\n')){
  let row=''
  for(const word of paragraph.trim().split(/\s+/)){
   const next=row?row+' '+word:word
   if(ctx.measureText(next).width<=490){row=next;continue}
   if(row)rows.push(row)
   row=''
   for(const ch of word){
    if(ctx.measureText(row+ch).width>490){rows.push(row);row=''}
    row+=ch
   }
  }
  if(row)rows.push(row)
 }
 return rows
}

function assemble(pages){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>']
 const kids=[]
 for(const content of pages){
  const id=objects.length+1
  kids.push(id+' 0 R')
  objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 3 0 R /B 4 0 R >> >> /Contents '+(id+1)+' 0 R >>')
  objects.push('<< /Length '+content.length+' >>\nstream\n'+content+'endstream')
 }
 objects[1]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>'
 let pdf='%PDF-1.4\n',xref='0000000000 65535 f \n'
 objects.forEach((obj,i)=>{
  xref+=String(pdf.length).padStart(10,'0')+' 00000 n \n'
  pdf+=(i+1)+' 0 obj\n'+obj+'\nendobj\n'
 })
 const size=objects.length+1
 pdf+='xref\n0 '+size+'\n'+xref+'trailer\n<< /Size '+size+' /Root 1 0 R >>\nstartxref\n'+pdf.length+'\n%%EOF\n'
 return new Blob([pdf],{type:'application/pdf'})
}

export function reportPDF(c,s,name){
 if(!s.done||!name)throw Error('Encerre o chamado antes de baixar o relatório.')
 const ctx=document.createElement('canvas').getContext('2d')
 const pages=[]
 let page='',y=0
 function start(){
  page=purple+' rg 0 780 595 62 re f\n'+line('WePurple Lab',42,804,17,true,'1 1 1')+
   line('UC4   /   RELATÓRIO DE ATENDIMENTO',342,806,10,true,'1 1 1')
  y=745
 }
 function finish(){
  page+='0.88 0.87 0.93 rg 42 54 511 1 re f\n'
  page+=line(ticket(c)+'   /   Simulação educacional   ·   Segurança Cibernética',42,34,9,false,muted)
  pages.push(page)
 }
 function paragraph(text,size=11,bold=false){
  for(const row of wrap(ctx,text,size,bold)){
   if(y<77){finish();start()}
   page+=line(row,42,y,size,bold)
   y-=size+5
  }
 }
 function section(label,text){
  if(y<111){finish();start()}
  y-=6
  page+=line(label,42,y,11,true,purple)
  y-=17
  paragraph(text.trim()||'Não registrado.')
  y-=4
 }
 start()
 paragraph(ticket(c)+'  ·  '+c.title,18,true)
 paragraph('Aluno: '+name,13,true)
 paragraph(c.lab+'   /   Prioridade P'+priority(c)+'   /   Encerrado',11)
 y-=10
 page+='0.95 0.93 1 rg 42 '+(y-45)+' 511 53 re f\n'
 for(const [x,label,value] of [[56,'PONTUAÇÃO',points(s)+' / 100 XP'],[210,'TEMPO DE RESOLUÇÃO',duration(s.elapsed)],[415,'TENTATIVAS',String(s.attempts)]]){
  page+=line(label,x,y-10,9,true,purple)+line(value,x,y-31,14,true)
 }
 y-=62
 section('Objetivo da missão',c.goal)
 section('Validação simulada',s.result)
 for(const [k,label] of Object.entries(fields)){
  if(s.notes[k].trim())section(label,s.notes[k])
 }
 section('Critérios de pontuação','Diagnóstico 20 XP   ·   Validação 50 XP   ·   Encerramento 30 XP')
 paragraph('Tempo em horas, minutos e segundos com o chamado visível. A duração não altera a pontuação.',10)
 finish()
 return assemble(pages.map((p,i)=>p+line('Página '+(i+1)+' de '+pages.length,480,34,9,false,muted)))
}
