import {Heart} from 'lucide-react';
import {Link} from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import {useStore} from '../context/StoreContext';
export default function Wishlist(){const {wishlist}=useStore();return <main className="container-wide py-12"><h1 className="text-5xl">Your wishlist</h1>{wishlist.length?<div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">{wishlist.map(p=><ProductCard key={p._id} product={p}/>)}</div>:<div className="py-24 text-center"><Heart size={40} className="mx-auto text-rose"/><h2 className="mt-5 text-3xl">Save what you love</h2><Link to="/shop" className="btn-primary mt-6">Explore collection</Link></div>}</main>}
