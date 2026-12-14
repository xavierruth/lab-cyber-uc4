import {fresh,fields,ticket,status,toolState,paired,meaningful,change,points,duration} from './domain.js'
export const key='wepurple.lab.v1'
export const sessionKey=key+'.session'
export function fullName(value){
 const name=value.normalize('NFC').trim().replace(/\s+/gu,' ')
 return name.length<=120&&/^\p{L}[\p{L}\p{M}]*(?:[’'.-][\p{L}\p{M}]+)*\.?(?: \p{L}[\p{L}\p{M}]*(?:[’'.-][\p{L}\p{M}]+)*\.?)+$/u.test(name)?name:''
}
export async function profileKey(name){
 const normalized=fullName(name).toLocaleLowerCase('pt-BR')
 if(!normalized)throw Error('Nome incompleto')
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(normalized))
 return key+'.'+Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
}
// O perfil e os pareceres ficam no armazenamento local. A aba mantém só a sessão.
export function readSession(session){
 try{return fullName(session().getItem(sessionKey)||'')}catch{return ''}
}
export function setSession(session,name){
 try{
  const area=session()
  if(name)area.setItem(sessionKey,name)
  else area.removeItem(sessionKey)
  return true
 }catch{return false}
}
export const initial=m=>({version:1,last:'srv',items:Object.fromEntries(m.cases.map(c=>[c.id,fresh(c.id)]))})
const range=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max
const one=(v,list)=>list.includes(v)
const subset=(a,list)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(v=>one(v,list))
const str=(v,n)=>typeof v==='string'&&v.length<=n
function shape(a,b){
 if(Array.isArray(b))return Array.isArray(a)&&(!b.length||a.length===b.length&&b.every((v,i)=>shape(a[i],v)))
 if(typeof b==='object')return a&&Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>Object.hasOwn(a,k)&&shape(a[k],b[k]))
 return typeof a===typeof b&&(typeof b!=='string'||str(a,1500))
}
// Ordem histórica das opções. Preserve o que foi escolhido, inclusive em casos encerrados.
const legacyTrace={delay:['','icmp','dns','tcp'],transport:['','tcp','udp','icmp']}
function migrateTrace(s){
 const t=s.tool
 let migrated=false
 for(const [field,values] of Object.entries(legacyTrace)){
  if(/^[1-3]$/.test(t[field])){
   t[field]=values[Number(t[field])]
   migrated=true
  }
  if(!values.includes(t[field]))return false
 }
 if(migrated&&(s.result||s.diag||s.valid)){
  change(s)
  s.feedback='A correção da WP-1041 mudou. Revise as respostas e valide novamente. Seus registros foram preservados.'
 }
 return true
}
function valid(c,s){
 const template=fresh(c.id)
 if(c.id==='watch')template.tool.seen=[]
 if(!shape(s,template)||!range(s.elapsed,Number.MAX_SAFE_INTEGER)||!range(s.hints,2)||!range(s.attempts,1e9)||![s.impact,s.urgent].every(x=>one(x,['','0','1'])))return false
 if(s.triage&&(+s.impact!==c.impact||+s.urgent!==c.urgent||!s.urgent||!s.impact))return false
 if(s.done&&(!s.valid||!s.triage||!['hyp','end','evidence'].every(k=>meaningful(s.notes[k]))))return false
 const t=s.tool
 if(c.term)return one(t.fix,['','nic','dns','gw'])&&subset(t.seen,['name','ip','config'])&&t.history.length<=24&&t.history.every(x=>str(x,500))
 switch(c.id){
  case 'sw':return range(t.port-1,34)&&t.ports.every(x=>one(x,[0,10,20,30]))
  case 'wire':return range(t.line,2)&&t.stage.every(v=>range(v,3))&&t.answer.every(x=>one(x,['',...paired]))
  case 'watch':return range(t.interval,1)&&t.seen.includes(0)&&subset(t.seen,[0,1])
  case 'trace':return range(t.detail,8)&&one(t.filter,['Todos','DNS','TCP','UDP','ICMP'])&&subset(t.seen,['DNS','TCP','UDP','ICMP','Todos'])&&migrateTrace(s)
  case 'fw':return subset(t.order.map(x=>x[0]),[0,1,2])
  case 'qa':return range(t.profile,4)&&[0,4].includes(t.results.length)&&t.results.every(x=>typeof x==='boolean')
 }
 return Object.hasOwn(toolState,c.id)
}
export function load(m,storage,profile=key){
 const root=initial(m)
 try{
  const raw=storage().getItem(profile)
  if(!raw)return [root,'']
  const a=JSON.parse(raw)
  if(a.version!==1||!Object.hasOwn(root.items,a.last))throw Error()
  let warning=''
  for(const c of m.cases){
   const s=a.items[c.id]
   if(s&&typeof s==='object'&&!Object.hasOwn(s,'elapsed'))s.elapsed=0
   if(valid(c,s))root.items[c.id]=s
   else warning='Missões com dados inválidos foram reiniciadas.'
  }
  root.last=a.last
  return [root,warning]
 }catch{return [root,'Armazenamento indisponível ou inválido. Sessão iniciada em memória.']}
}
export function save(state,storage,profile=key){
 try{storage().setItem(profile,JSON.stringify(state));return true}catch{return false}
}
const safe=s=>s.replace(/[\u0000-\u001f\u007f\u202a-\u202e]/g,' ').replace(/[\\`*_{}[\]()<>#+.!|~:&=-]/g,'\\$&').trim()
export function markdown(c,s,name){
 const lines=['# Parecer '+ticket(c)+' — '+c.title,'WePurple Lab • Dados fictícios • '+status(s)]
 if(name)lines.push('Aluno: '+safe(name),'Pontuação: '+points(s)+' / 100 XP')
 if(s.done)lines.push('Tempo de resolução (hh:mm:ss): '+duration(s.elapsed))
 for(const [key,title] of Object.entries(fields)){
  if(key==='end')lines.push('## Validação simulada',safe(s.result)||'Teste não realizado ou pendente após alteração.')
  lines.push('## '+title,safe(s.notes[key])||'Não registrado.')
 }
 return lines.join('\n\n')+'\n'
}
