const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict')
const store = new Map()
const token = require('node:crypto').randomUUID()
let mail
const context = {
  LockService:{getScriptLock:()=>({waitLock(){}, releaseLock(){}})},
  PropertiesService:{getScriptProperties:()=>({
    getProperty:k=>store.get(k), setProperty:(k,v)=>store.set(k,v), deleteProperty:k=>store.delete(k)
  })},
  Utilities:{formatDate:()=> 'date',getUuid:()=>token},
  ScriptApp:{getService:()=>({getUrl:()=> 'https://example.test'})},
  MailApp:{getRemainingDailyQuota:()=>10,sendEmail:(to,title,text)=>{mail=text}}
}
vm.runInNewContext(['QRCode','Code'].map(n=>fs.readFileSync('gas/contact-form/'+n+'.gs','utf8')).join('\n')+
  '\npage=x=>x;digest=x=>x;newCode=()=>"VT-TEST";this.phone=PHONE',context)
const post = parameter=>context.doPost({parameter})
function hidden(html){assert.ok(!html.includes(context.phone) && !/wa\.me|sms:|<svg/.test(html))}
const data={name:'Test',email:'test@example.org',message:'Mehr Kraft'}
hidden(post({...data,email:''}))
hidden(post(data))
assert.ok(mail.includes(token))
hidden(context.doGet({parameter:{token}}))
hidden(post({token:'bad'}))
const opened=post({token})
assert.ok(opened.includes('wa.me/') && opened.includes('<svg'))
hidden(post({token}))
assert.ok(![...store.keys()].some(k=>k.startsWith('subscriber:')))
store.set('pending:'+token,JSON.stringify({expires:1,contact:data}))
hidden(post({token}))
