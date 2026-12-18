import {useEffect,useRef} from 'react';

type TurnstileOptions = {
  sitekey:string;
  theme?:'light'|'dark'|'auto';
  size?:'normal'|'compact'|'flexible';
  callback?:(token:string)=>void;
  'expired-callback'?:(token?:string)=>void;
  'error-callback'?:(errorCode?:string)=>void;
};
type TurnstileApi = {
  render:(container:HTMLElement,options:TurnstileOptions)=>string;
  reset:(widgetId?:string)=>void;
  remove:(widgetId:string)=>void;
};
declare global { interface Window { turnstile?:TurnstileApi; } }

type Props = {
  siteKey:string;
  onToken:(token:string)=>void;
  onError?:()=>void;
  resetKey?:number;
  theme?:'light'|'dark'|'auto';
};
const SCRIPT_ID='hx-cloudflare-turnstile-script';

export default function CloudflareTurnstile({siteKey,onToken,onError,resetKey=0,theme='light'}:Props) {
  const containerRef=useRef<HTMLDivElement|null>(null);
  const widgetIdRef=useRef<string|null>(null);
  const tokenCallbackRef=useRef(onToken);
  const errorCallbackRef=useRef(onError);

  useEffect(()=>{tokenCallbackRef.current=onToken;},[onToken]);
  useEffect(()=>{errorCallbackRef.current=onError;},[onError]);

  useEffect(()=>{
    if(!siteKey || !containerRef.current) return;
    let cancelled=false;
    let script:HTMLScriptElement|null=null;
    const renderWidget=()=>{
      if(cancelled || !window.turnstile || !containerRef.current || widgetIdRef.current) return;
      widgetIdRef.current=window.turnstile.render(containerRef.current,{
        sitekey:siteKey,
        theme,
        size:'flexible',
        callback:(token)=>tokenCallbackRef.current(token),
        'expired-callback':()=>tokenCallbackRef.current(''),
        'error-callback':()=>{tokenCallbackRef.current('');errorCallbackRef.current?.();}
      });
    };
    if(window.turnstile) renderWidget();
    else {
      const existing=document.getElementById(SCRIPT_ID) as HTMLScriptElement|null;
      if(existing) {
        script=existing;
        existing.addEventListener('load',renderWidget);
      } else {
        script=document.createElement('script');
        script.id=SCRIPT_ID;
        script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async=true;
        script.defer=true;
        script.addEventListener('load',renderWidget);
        script.addEventListener('error',()=>errorCallbackRef.current?.());
        document.head.appendChild(script);
      }
    }
    return ()=>{
      cancelled=true;
      if(script) script.removeEventListener('load',renderWidget);
      if(widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current=null;
      }
    };
  },[siteKey,theme]);

  useEffect(()=>{
    if(resetKey>0 && widgetIdRef.current && window.turnstile) window.turnstile.reset(widgetIdRef.current);
  },[resetKey]);

  if(!siteKey) return null;
  return <div className="hx-turnstile-wrap" ref={containerRef} aria-label="Vérification anti-robot"/>;
}
