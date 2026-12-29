import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {Heart,Menu,Search,ShoppingBag,X} from 'lucide-react';
import {useStore} from '../context/StoreContext';
export default function Header(){
 const [open,setOpen]=useState(false),[search,setSearch]=useState(''),[searchOpen,setSearchOpen]=useState(false);
 const {cartCount,wishlist}=useStore(),navigate=useNavigate();
 const submit=e=>{e.preventDefault();navigate(`/shop?q=${encodeURIComponent(search)}`);setSearchOpen(false)};
 return <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur">
 <div className="container-wide flex h-20 items-center justify-between border-b border-brown/10"><button onClick={()=>setOpen(!open)} className="lg:hidden" aria-label="Open menu">{open?<X/>:<Menu/>}</button>
 <Link to="/" className="text-center"><span className="block font-serif text-2xl font-bold tracking-[.12em] sm:text-3xl">JAYA</span><span className="block text-[9px] font-semibold tracking-[.35em]">LADIES WEAR</span></Link>
 <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-wider lg:flex"><Link to="/shop">New In</Link><Link to="/shop?category=Kurtis">Kurtis</Link><Link to="/shop?category=Sarees">Sarees</Link><Link to="/shop?category=Western Wear">Western</Link><Link to="/shop?category=Dresses">Dresses</Link><Link to="/shop">All Collections</Link></nav>
 <div className="flex items-center gap-4"><button onClick={()=>setSearchOpen(!searchOpen)} aria-label="Search"><Search size={20}/></button><Link to="/wishlist" className="relative hidden sm:block" aria-label="Wishlist"><Heart size={20}/>{wishlist.length>0&&<b className="absolute -right-2 -top-2 rounded-full bg-rose px-1 text-[9px] text-white">{wishlist.length}</b>}</Link><Link to="/cart" className="relative" aria-label="Shopping bag"><ShoppingBag size={20}/>{cartCount>0&&<b className="absolute -right-2 -top-2 rounded-full bg-rose px-1 text-[9px] text-white">{cartCount}</b>}</Link></div></div>
 {searchOpen&&<form onSubmit={submit} className="border-t border-brown/10 bg-white p-4"><div className="container-wide flex"><input autoFocus value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search kurtis, sarees, dresses..." className="flex-1 border-b border-brown bg-transparent py-3 outline-none"/><button className="btn-primary">Search</button></div></form>}
 {open&&<nav className="border-t bg-cream p-6 lg:hidden">{['New In','Kurtis','Sarees','Western Wear','Dresses','All Collections'].map((x,i)=><Link key={x} onClick={()=>setOpen(false)} to={i===5?'/shop':`/shop?category=${encodeURIComponent(x==='New In'?'New Arrivals':x)}`} className="block border-b py-3 font-serif text-xl">{x}</Link>)}</nav>}
 </header>
}
