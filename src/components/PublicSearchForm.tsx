import {useEffect,useId,useState,type FormEvent} from 'react';
import {useNavigate} from 'react-router-dom';
import {Search} from 'lucide-react';
import {useLanguage} from '../lib/Language';
import {getPublicSearchCopy} from '../lib/publicSearch';

type PublicSearchFormProps={variant?:'header'|'hero'|'page';initialValue?:string};

export default function PublicSearchForm({variant='header',initialValue=''}:PublicSearchFormProps) {
  const {locale}=useLanguage();
  const copy=getPublicSearchCopy(locale);
  const navigate=useNavigate();
  const inputId=useId();
  const [value,setValue]=useState(initialValue);

  useEffect(()=>setValue(initialValue),[initialValue]);

  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const query=value.trim();
    if(!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <form className={`hx-public-search hx-public-search--${variant}`} role="search" onSubmit={submit}>
      <label className="hx-public-search-label" htmlFor={inputId}>{copy.label}</label>
      <Search size={19} aria-hidden="true"/>
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={event=>setValue(event.target.value)}
        placeholder={copy.placeholder}
        aria-label={copy.placeholder}
        autoComplete="off"
        maxLength={120}
      />
      <button type="submit" disabled={!value.trim()}>
        <Search size={16} aria-hidden="true"/>
        <span>{copy.submit}</span>
      </button>
    </form>
  );
}
