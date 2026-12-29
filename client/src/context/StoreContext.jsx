import { createContext,useContext,useEffect,useMemo,useState } from 'react';
import api from '../services/api';
const StoreContext=createContext(null);
export function StoreProvider({children}){
 const [products,setProducts]=useState([]),[cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('jaya-cart')||'[]'));
 const [loadingProducts,setLoadingProducts]=useState(true);
 const [wishlist,setWishlist]=useState(()=>JSON.parse(localStorage.getItem('jaya-wishlist')||'[]'));
 const [toast,setToast]=useState('');
 useEffect(()=>{api.get('/products').then(r=>setProducts(r.data.data||[])).catch(()=>setProducts([])).finally(()=>setLoadingProducts(false));},[]);
 useEffect(()=>localStorage.setItem('jaya-cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('jaya-wishlist',JSON.stringify(wishlist)),[wishlist]);
 const notify=(message)=>{setToast(message);setTimeout(()=>setToast(''),2500)};
 const addToCart=(product,quantity=1,size=product.sizes?.[0],color=product.colors?.[0])=>{
  setCart(v=>{const i=v.findIndex(x=>x._id===product._id&&x.size===size&&x.color===color);if(i>=0)return v.map((x,n)=>n===i?{...x,quantity:x.quantity+quantity}:x);return [...v,{...product,quantity,size,color}]});
  notify(`${product.name} added to bag`);
 };
 const removeFromCart=(id,size,color)=>setCart(v=>v.filter(x=>!(x._id===id&&x.size===size&&x.color===color)));
 const clearCart=()=>setCart([]);
 const updateQuantity=(id,size,color,quantity)=>setCart(v=>v.map(x=>x._id===id&&x.size===size&&x.color===color?{...x,quantity:Math.max(1,quantity)}:x));
 const toggleWishlist=(product)=>{const exists=wishlist.some(x=>x._id===product._id);setWishlist(v=>exists?v.filter(x=>x._id!==product._id):[...v,product]);notify(exists?'Removed from wishlist':'Saved to wishlist')};
 const value=useMemo(()=>({products,loadingProducts,cart,wishlist,toast,notify,addToCart,removeFromCart,clearCart,updateQuantity,toggleWishlist,cartCount:cart.reduce((n,x)=>n+x.quantity,0),cartTotal:cart.reduce((n,x)=>n+(x.price*x.quantity),0)}),[products,loadingProducts,cart,wishlist,toast]);
 return <StoreContext.Provider value={value}>{children}{toast&&<div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 bg-brown px-5 py-3 text-sm text-white shadow-xl">{toast}</div>}</StoreContext.Provider>
}
export const useStore=()=>useContext(StoreContext);
