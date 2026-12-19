import {useEffect,useMemo,useState} from 'react';
import {ArrowUpRight,CheckCircle2,Copy,Flame,Globe2,Megaphone,Share2,ShieldCheck,Sparkles,UsersRound} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../lib/Language';
import {supabase} from '../lib/supabase';

type Campaign={
  id:string;tag:string;titleFr:string;titleEn:string;
  descFr:string;descEn:string;image:string;
  goalXof:number;raisedXof:number;backers:number;daysLeft:number;
  milestonesFr:string[];milestonesEn:string[];
};

const CAMPAIGNS:Campaign[]=[
  {
    id:'equipmall-marketplace',
    tag:'EQUIPMALL · B2B & LOGISTIQUE',
    titleFr:'EQUIPMALL — Déploiement Marketplace & Logistique Afrique de l’Ouest',
    titleEn:'EQUIPMALL — West Africa B2B Marketplace & Logistics Rollout',
    descFr:'Accélérer la mise en ligne des fournisseurs vérifiés, du suivi de commandes et des paiements Mobile Money / internationaux.',
    descEn:'Accelerate verified supplier onboarding, order tracking and Mobile Money / international payments.',
    image:'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
    goalXof:25000000,raisedXof:6450000,backers:38,daysLeft:45,
    milestonesFr:['Connecteurs CinetPay / FedaPay','Réseau fournisseurs Lomé–Cotonou–Abidjan','Centre logistique & transit'],
    milestonesEn:['CinetPay / FedaPay connectors','Lomé–Cotonou–Abidjan supplier hub','Logistics & transit center']
  },
  {
    id:'equipmall-machinery',
    tag:'EQUIPMALL · INDUSTRIE & BTP',
    titleFr:'EQUIPMALL — Centrale d’Achat Machines & Équipements Pro',
    titleEn:'EQUIPMALL — Industrial Machinery & Pro Equipment Hub',
    descFr:'Financer le stock pilote d’équipements agricoles, BTP et solaires disponibles immédiatement au Togo.',
    descEn:'Fund pilot stock of agricultural, construction and solar equipment immediately available in Togo.',
    image:'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1000&q=80',
    goalXof:40000000,raisedXof:9200000,backers:24,daysLeft:60,
    milestonesFr:['Showroom Lomé','Importation groupée sécurisée','Service après-vente & garantie'],
    milestonesEn:['Lomé showroom','Secured group import','After-sales & warranty']
  },
  {
    id:'nenyo-ecosystem',
    tag:'NENYO · ÉCOSYSTÈME AUTONOME',
    titleFr:'NENYO — Plateforme Services Numériques & Innovation',
    titleEn:'NENYO — Digital Services & Innovation Platform',
    descFr:'Structurer les outils digitaux autonomes et le réseau de partenaires techniques de l’initiative NENYO.',
    descEn:'Build autonomous digital tools and the technical partner network for NENYO.',
    image:'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1000&q=80',
    goalXof:15000000,raisedXof:3100000,backers:19,daysLeft:52,
    milestonesFr:['Architecture cloud & IA','Intégrations API partenaires','Lancement pilote'],
    milestonesEn:['Cloud & AI architecture','Partner API integrations','Pilot launch']
  }
];

const TIERS=[
  {amount:25000,labelFr:'Soutien Pionnier',labelEn:'Pioneer Backer',perkFr:'Badge contributeur + rapport trimestriel',perkEn:'Backer badge + quarterly report'},
  {amount:100000,labelFr:'Pack Visibilité',labelEn:'Visibility Pack',perkFr:'Mention partenaire + 1 semaine pub EQUIPMALL',perkEn:'Partner mention + 1-week EQUIPMALL ad'},
  {amount:500000,labelFr:'Partenaire Stratégique',labelEn:'Strategic Partner',perkFr:'Accès Data Room + remise sourcing 5%',perkEn:'Data Room access + 5% sourcing discount'},
  {amount:2500000,labelFr:'Co-Investisseur Projet',labelEn:'Project Co-Investor',perkFr:'Dossier financier complet + comité projet',perkEn:'Full financial dossier + project board'},
];

const CHANNELS=[
  {id:'whatsapp',label:'WhatsApp'},
  {id:'facebook',label:'Facebook'},
  {id:'linkedin',label:'LinkedIn'},
  {id:'tiktok',label:'TikTok'},
  {id:'email',label:'E-mail'},
];

const PAY_METHODS=['CinetPay (TMoney / Flooz / Carte)','FedaPay','PayPal','Virement / Engagement'];

export default function CrowdfundingPage(){
  const {locale}=useLanguage();
  const fr=locale==='fr';
  const [campaigns,setCampaigns]=useState<Campaign[]>(CAMPAIGNS);
  const [selectedId,setSelectedId]=useState(CAMPAIGNS[0].id);
  useEffect(()=>{
    if(!supabase)return;
    void supabase.from('hx_crowdfunding_campaigns').select('*').eq('status','active').order('created_at',{ascending:false}).then(({data})=>{
      if(!data?.length)return;
      const live:Campaign[]=data.map((r:any)=>({
        id:r.id,tag:r.tag||'HORIZONXPERT · PROJET',
        titleFr:r.title_fr||r.id,titleEn:r.title_en||r.title_fr||r.id,
        descFr:r.desc_fr||'',descEn:r.desc_en||r.desc_fr||'',
        image:r.image_url||CAMPAIGNS[0].image,
        goalXof:Math.max(1,Number(r.goal_xof)||1000000),
        raisedXof:Number(r.raised_xof)||0,
        backers:Number(r.backers_count)||0,
        daysLeft:Number(r.days_left)||30,
        milestonesFr:['Gouvernance & suivi transparent','Déploiement opérationnel','Reporting contributeurs'],
        milestonesEn:['Transparent governance','Operational rollout','Backer reporting']
      }));
      setCampaigns(live);
      setSelectedId(live[0].id);
    });
  },[]);
  const [amount,setAmount]=useState(100000);
  const [payMethod,setPayMethod]=useState(PAY_METHODS[0]);
  const [channel,setChannel]=useState('whatsapp');
  const [copied,setCopied]=useState(false);
  const [aiPost,setAiPost]=useState('');
  const [busy,setBusy]=useState(false);
  const [payMsg,setPayMsg]=useState('');

  const active=useMemo(()=>campaigns.find(c=>c.id===selectedId)||campaigns[0]||CAMPAIGNS[0],[campaigns,selectedId]);
  const pct=Math.min(100,Math.round((active.raisedXof/active.goalXof)*100));
  const origin=typeof window!=='undefined'?window.location.origin:'https://horizonxpert-portal.phattah6.workers.dev';
  const shareUrl=`${origin}/crowdfunding?project=${active.id}&utm_source=${channel}&utm_campaign=equipmall_crowd`;
  const shareText=fr?`Découvrez et soutenez le projet ${active.titleFr} sur HorizonXpert : ${shareUrl}`:`Support ${active.titleEn} on HorizonXpert: ${shareUrl}`;

  const requestTopic=encodeURIComponent(
    `Crowdfunding [${active.id}] — ${amount.toLocaleString('fr-FR')} FCFA via ${payMethod}`
  );

  async function runAiPitch(){
    if(!supabase)return;
    setBusy(true);
    const {data}=await supabase.functions.invoke('hx-ecosystem-gateway',{body:{action:'ai_assist',prompt:`Rédige un court post ${channel} percutant (3 phrases) pour lever des fonds pour ${active.titleFr} (${active.goalXof} FCFA). Lien: ${shareUrl}`}});
    setBusy(false);
    setAiPost(data?.text||`[${channel.toUpperCase()}] 🚀 ${active.titleFr}\nObjectif : ${active.goalXof.toLocaleString('fr-FR')} FCFA (${pct}% déjà atteint, ${active.backers} contributeurs).\nParticipez ou partagez la campagne : ${shareUrl} #HorizonXpert #EQUIPMALL`);
  }
  async function startCheckout(){
    if(!supabase)return;
    setBusy(true);setPayMsg('');
    const {data}=await supabase.functions.invoke('hx-ecosystem-gateway',{body:{action:'checkout_init',provider:'cinetpay',amount_xof:amount,description:active.titleFr,return_url:window.location.href}});
    setBusy(false);
    const url=data?.data?.data?.payment_url;
    if(url){window.location.href=url;return;}
    setPayMsg(fr?'Clés marchandes CinetPay/FedaPay en attente dans Supabase Secrets : utilisez le bouton de validation ci-dessous pour enregistrer votre engagement.':'Merchant keys pending in Supabase Secrets: use the confirmation button below to record your pledge.');
  }

  function copyLink(){
    if(navigator.clipboard){
      void navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(()=>setCopied(false),2500);
    }
  }

  return (
    <div className="hx-crowd-page">
      <section className="hx-public-services-hero">
        <div className="container">
          <span className="eyebrow"><span className="orange-line"/>{fr?'HORIZONXPERT · CROWDFUNDING AUTONOME':'HORIZONXPERT · AUTONOMOUS CROWDFUNDING'}</span>
          <h1>{fr?'Financez les projets EQUIPMALL et menez des campagnes multicanaux.':'Fund EQUIPMALL projects & run multichannel campaigns.'}</h1>
          <p>{fr?'Plateforme autonome intégrée à l’écosystème HorizonXpert : présentation des projets, paliers de participation, suivi multicanal et règlements sécurisés.':'Autonomous crowdfunding platform within HorizonXpert: project showcase, funding tiers, multichannel tracking and secure settlements.'}</p>
          <div className="hx-public-services-hero-actions">
            <a className="button" href="#contribuer"><Flame size={17}/>{fr?'Soutenir un projet':'Back a project'}<ArrowUpRight size={17}/></a>
            <Link className="button button-ghost" to="/invest">{fr?'Portail Investisseurs':'Investor Portal'}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow"><span className="orange-line"/>{fr?'PROJETS EN CAMPAGNE':'ACTIVE CAMPAIGNS'}</span>
            <h2>{fr?'Glissez pour explorer les projets EQUIPMALL & HorizonXpert.':'Swipe to explore EQUIPMALL & HorizonXpert projects.'}</h2>
          </div>

          <div className="hx-crowd-rail">
            {campaigns.map(c=>{
              const p=Math.min(100,Math.round((c.raisedXof/c.goalXof)*100));
              return (
                <article key={c.id} className={`hx-crowd-card${c.id===active.id?' is-selected':''}`} onClick={()=>setSelectedId(c.id)}>
                  <div className="hx-ad-media">
                    <img src={c.image} alt={fr?c.titleFr:c.titleEn} loading="lazy"/>
                    <span className="hx-ad-badge">{c.tag}</span>
                  </div>
                  <div className="hx-ad-body">
                    <h3>{fr?c.titleFr:c.titleEn}</h3>
                    <p>{fr?c.descFr:c.descEn}</p>
                    <div className="hx-crowd-progress"><span style={{width:`${p}%`}}/></div>
                    <div className="hx-crowd-stats">
                      <strong>{c.raisedXof.toLocaleString('fr-FR')} FCFA</strong>
                      <span>{p}% · {c.backers} {fr?'contributeurs':'backers'} · {c.daysLeft}j</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="contribuer" style={{background:'#f8fafc'}}>
        <div className="container">
          <div className="hx-crowd-workspace">
            <div className="hx-crowd-panel">
              <span className="eyebrow"><span className="orange-line"/>{active.tag}</span>
              <h2>{fr?active.titleFr:active.titleEn}</h2>
              <div className="hx-crowd-progress"><span style={{width:`${pct}%`}}/></div>
              <p><strong>{active.raisedXof.toLocaleString('fr-FR')} FCFA</strong> / {active.goalXof.toLocaleString('fr-FR')} FCFA ({pct}%)</p>
              <div className="hx-crowd-milestones">
                {(fr?active.milestonesFr:active.milestonesEn).map(m=>(
                  <span key={m}><CheckCircle2 size={14}/>{m}</span>
                ))}
              </div>

              <h3><Sparkles size={17}/>{fr?'1. Choisissez votre palier de participation':'1. Select your contribution tier'}</h3>
              <div className="hx-tiers-rail">
                {TIERS.map(t=>(
                  <button type="button" key={t.amount} className={`hx-tier-card${amount===t.amount?' is-selected':''}`} onClick={()=>setAmount(t.amount)}>
                    <strong>{t.amount.toLocaleString('fr-FR')} FCFA</strong>
                    <span>{fr?t.labelFr:t.labelEn}</span>
                    <small>{fr?t.perkFr:t.perkEn}</small>
                  </button>
                ))}
              </div>

              <h3><ShieldCheck size={17}/>{fr?'2. Mode de règlement':'2. Payment method'}</h3>
              <div className="hx-pay-pills">
                {PAY_METHODS.map(pm=>(
                  <button type="button" key={pm} className={payMethod===pm?'is-selected':''} onClick={()=>setPayMethod(pm)}>{pm}</button>
                ))}
              </div>

              <div className="hx-crowd-actions" style={{display:"flex",flexWrap:"wrap",gap:"10px"}}>
                <button type="button" className="button button-ghost" disabled={busy} onClick={startCheckout}>{fr?"Payer en ligne (CinetPay)":"Pay online (CinetPay)"}</button>
                <Link className="button" to={`/requests?topic=${requestTopic}`}>
                  <UsersRound size={16}/>{fr?`Valider ma contribution (${amount.toLocaleString('fr-FR')} FCFA)`:`Confirm contribution (${amount.toLocaleString('fr-FR')} XOF)`}<ArrowUpRight size={16}/>
                </Link>
              </div>
            </div>

            <div className="hx-crowd-panel hx-crowd-share-box">
              <span className="eyebrow"><span className="orange-line"/>{fr?'CAMPAGNES MULTICANAUX':'MULTICHANNEL CAMPAIGNS'}</span>
              <h3><Megaphone size={18}/>{fr?'Diffusez ce projet et suivez chaque canal':'Share this project & track every channel'}</h3>
              <p>{fr?'Sélectionnez un canal pour générer un lien UTM traçable et le diffuser en un clic :':'Pick a channel to generate a tracked UTM link and share in one click:'}</p>
              <div className="hx-pay-pills">
                {CHANNELS.map(ch=>(
                  <button type="button" key={ch.id} className={channel===ch.id?'is-selected':''} onClick={()=>setChannel(ch.id)}>{ch.label}</button>
                ))}
              </div>
              <div className="hx-utm-box">
                <code>{shareUrl}</code>
                <button type="button" onClick={copyLink}><Copy size={15}/>{copied?(fr?'Copié !':'Copied!'):(fr?'Copier':'Copy')}</button>
              </div>
              {payMsg&&<p style={{fontSize:13,color:"#b45309",margin:"8px 0"}}>{payMsg}</p>}
              <div style={{margin:"10px 0"}}><button type="button" className="button button-small" disabled={busy} onClick={runAiPitch}><Sparkles size={14}/>{fr?"Générer un post IA":"Generate AI post"}</button>{aiPost&&<p style={{fontSize:13,background:"#f8fafc",padding:10,borderRadius:8,marginTop:8}}>{aiPost}</p>}</div>
              <div className="hx-share-links">
                <a className="button button-small" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer"><Share2 size={14}/>WhatsApp</a>
                <a className="button button-small" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer"><Globe2 size={14}/>LinkedIn</a>
                <a className="button button-small" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
                <a className="button button-small" href={`mailto:?subject=${encodeURIComponent(active.titleFr)}&body=${encodeURIComponent(shareText)}`}>E-mail</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
