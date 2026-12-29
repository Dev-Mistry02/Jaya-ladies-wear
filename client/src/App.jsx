import {useEffect} from 'react';
import {Routes,Route,Outlet,useLocation} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import Admin from './pages/Admin';
import Info from './pages/Info';
function ScrollToTop(){
 const {pathname,search}=useLocation();
 useEffect(()=>{
  window.scrollTo({top:0,left:0,behavior:'smooth'});
 },[pathname,search]);
 return null;
}
function StoreLayout(){return <><Header/><Outlet/><Footer/></>}
export default function App(){return <><ScrollToTop/><Routes>
 <Route path="/admin/*" element={<Admin/>}/>
 <Route element={<StoreLayout/>}>
  <Route index element={<Home/>}/>
  <Route path="/shop" element={<Shop/>}/>
  <Route path="/shop/:category" element={<Shop/>}/>
  <Route path="/product/:slug" element={<Product/>}/>
  <Route path="/cart" element={<Cart/>}/>
  <Route path="/checkout" element={<Checkout/>}/>
  <Route path="/wishlist" element={<Wishlist/>}/>
  <Route path="/about" element={<Info/>}/>
  <Route path="/contact" element={<Info/>}/>
  <Route path="/size-guide" element={<Info/>}/>
  <Route path="/privacy" element={<Info/>}/>
  <Route path="/terms" element={<Info/>}/>
  <Route path="/faqs" element={<Info/>}/>
  <Route path="/journal" element={<Info/>}/>
  <Route path="*" element={<Info/>}/>
 </Route>
</Routes></>}
