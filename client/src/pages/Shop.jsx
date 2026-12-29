import {useMemo,useState,useEffect} from 'react';
import {useSearchParams,useParams} from 'react-router-dom';
import {SlidersHorizontal} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import {useStore} from '../context/StoreContext';
import {PRODUCT_CATEGORIES} from '../constants';
export default function Shop(){
 const {products,loadingProducts}=useStore(),[params,setParams]=useSearchParams(),routeParams=useParams(),[sort,setSort]=useState('newest'),[open,setOpen]=useState(false);
 const category=routeParams.category ? decodeURIComponent(routeParams.category).replace(/-/g,' ') : (params.get('category')||''),query=params.get('q')||'';
 const list=useMemo(()=>{const normalized=category.trim().toLowerCase();let v=products.filter(p=>{const productCategory=typeof p.category==='object'?p.category?.name:p.category;return (!normalized||String(productCategory||'').toLowerCase()===normalized)&&(!query||p.name.toLowerCase().includes(query.toLowerCase()))});if(sort==='low')v=[...v].sort((a,b)=>a.price-b.price);if(sort==='high')v=[...v].sort((a,b)=>b.price-a.price);if(sort==='popular')v=[...v].sort((a,b)=>b.rating-a.rating);return v},[products,category,query,sort]);
 useEffect(()=>{document.title=category?`${category} | Jaya`:'Shop | Jaya';},[category]);
 return <main className="container-wide py-12"><p className="eyebrow">Curated for you</p><h1 className="mt-2 text-5xl">{category||'Shop the collection'}</h1><p className="mt-3 text-sm text-brown/60">{list.length} thoughtfully selected pieces</p>
 <div className="my-8 flex items-center justify-between border-y border-brown/15 py-4"><button onClick={()=>setOpen(!open)} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><SlidersHorizontal size={16}/> Filters</button><select value={sort} onChange={e=>setSort(e.target.value)} className="bg-transparent text-xs font-semibold outline-none"><option value="newest">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="popular">Popularity</option></select></div>
 {open&&<div className="mb-8 grid gap-4 border-b pb-8 sm:grid-cols-4">{['All',...PRODUCT_CATEGORIES].map(c=><button key={c} onClick={()=>setParams(c==='All'?{}:{category:c})} className={`border px-4 py-3 text-xs ${category===c?'border-brown bg-brown text-white':'border-brown/20'}`}>{c}</button>)}</div>}
 {loadingProducts?<Loading/>:list.length?<div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">{list.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="py-24 text-center"><h2 className="text-3xl">No pieces found</h2><p className="mt-3 text-brown/60">Try a different category or search term.</p></div>}</main>
}
