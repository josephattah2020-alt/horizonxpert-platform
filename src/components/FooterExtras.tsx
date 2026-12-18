import {useState,type FormEvent} from 'react';
import {Mail} from 'lucide-react';
import {HORIZONXPERT_CONTACT} from '../lib/contact';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';

const COLORS=['#1877F2','#111827','#EA4335'];
const ICONS=['f','♪','G'];

export default function FooterExtras(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [mail,setMail]=useState('');
  const [msg,setMsg]=useState('');
  async function onSub(e:FormEvent){
    e.preventDefault();
    if(!mail.trim())return;
    if(supabase) await supabase.from('hx_newsletter_subscribers').insert({email:mail.trim().toLowerCase()});
    setMsg(fr?'Inscription enregistrée !':'Subscribed!');
    setMail('');
  }
  return(
    <div style={{marginTop:14,display:'grid',gap:12,maxWidth:360}}>
      <div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
        {HORIZONXPERT_CONTACT.socials.map((s,i)=>(
          <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label} style={{width:36,height:36,borderRadius:'50%',background:COLORS[i]||'#2563eb',color:'#fff',display:'inline-flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:14,textDecoration:'none'}}>{ICONS[i]||'↗'}</a>
        ))}
      </div>
      <form onSubmit={onSub} style={{display:'flex',flexWrap:'wrap',gap:8}}>
        <input type="email" required value={mail} onChange={e=>setMail(e.target.value)} placeholder="votre@email.com" aria-label="Newsletter" style={{flex:'1 1 160px',minWidth:0,padding:'9px 12px',borderRadius:9,border:0,fontSize:13.5,color:'#0f172a'}}/>
        <button type="submit" style={{flexShrink:0,display:'inline-flex',alignItems:'center',gap:5,padding:'9px 14px',borderRadius:9,border:0,background:'#ea580c',color:'#fff',fontWeight:700,fontSize:13.5,cursor:'pointer'}}><Mail size={14}/>{fr?'S’inscrire':'Join'}</button>
      </form>
      {msg&&<div style={{fontSize:12,color:'#86efac'}}>{msg}</div>}
    </div>
  );
}
