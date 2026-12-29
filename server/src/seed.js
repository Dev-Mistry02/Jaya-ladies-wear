import 'dotenv/config';
import mongoose from 'mongoose';
import {Category,Product} from './models.js';
await mongoose.connect(process.env.MONGODB_URI);
await Promise.all([Category.deleteMany(),Product.deleteMany()]);
const cats={};
for(const name of ['Kurtis','Sarees','Dresses','Western Wear','Co-ord Sets','Tops','Leggings']){cats[name]=await Category.create({name,slug:name.toLowerCase().replace(/\s+/g,'-')})}
const photos=[
 'https://images.unsplash.com/photo-1610030469983-98e550d6193c',
 'https://images.unsplash.com/photo-1610030469668-8e5f63c5bc2d',
 'https://images.unsplash.com/photo-1595777457583-95e059d581b8',
 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03',
 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b'
];
for(let i=0;i<12;i++){const name=['Rose Embroidered Kurti','Ivory Silk Saree','Bloom Midi Dress','Olive Co-ord Set','City Casual Top','Classic Straight Kurti','Festive Chanderi Saree','Floral Summer Dress','Modern Blazer Set','Everyday Cotton Top','Printed Palazzo Set','Evening Anarkali'][i];const category=['Kurtis','Sarees','Dresses','Co-ord Sets','Tops','Kurtis','Sarees','Dresses','Western Wear','Tops','Co-ord Sets','Dresses'][i];const price=[1499,3999,2499,2999,899,1299,4499,2199,3499,799,2799,3299][i];await Product.create({name,slug:name.toLowerCase().replace(/\s+/g,'-'),description:'An elegant Jaya signature piece crafted with premium fabric, considered detailing and a flattering silhouette.',sku:`JW-${100+i}`,category:cats[category]._id,price,originalPrice:Math.round(price*1.35),discount:26,sizes:['XS','S','M','L','XL'],colors:['Rose','Ivory','Olive'],images:[{url:photos[i%photos.length]}],stock:20+i,featured:i<4,trending:i%3===0,rating:4.5+(i%4)/10,numReviews:8+i})}
console.log('Demo catalog created');
await mongoose.disconnect();
