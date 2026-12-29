import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import multer from 'multer';
import {v2 as cloudinary} from 'cloudinary';
import {Category,Product,User,Order,Coupon} from './models.js';
cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
const cloudinaryFolder=process.env.CLOUDINARY_UPLOAD_FOLDER||'jaya-ladies-wear';
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:10*1024*1024},fileFilter:(req,file,cb)=>cb(null,['image/jpeg','image/png','image/webp'].includes(file.mimetype))});
const app=express();
app.use(helmet());
const allowedOrigins=new Set([
 'http://localhost:5173',
 'http://172.20.10.8:5173',
 'https://jaya-ladies-wear.onrender.com',
 process.env.CLIENT_URL
].filter(Boolean));
app.use(cors({origin:(origin,callback)=>callback(null,!origin||allowedOrigins.has(origin))}));
app.use(express.json({limit:'10mb'}));
app.use('/api',rateLimit({windowMs:15*60*1000,max:300}));
const ok=(res,data,message='Success')=>res.json({success:true,message,data});
const asyncRoute=fn=>async(req,res,next)=>{try{await fn(req,res,next)}catch(e){next(e)}};
app.get('/api/health',(req,res)=>res.json({success:true,message:'Jaya API is running'}));
app.get('/api/uploads/cloudinary-status',asyncRoute(async(req,res)=>{if(!process.env.CLOUDINARY_CLOUD_NAME||!process.env.CLOUDINARY_API_KEY||!process.env.CLOUDINARY_API_SECRET)return res.status(503).json({message:'Cloudinary credentials are not configured'});try{const result=await cloudinary.api.ping();ok(res,{configured:true,status:result.status,folder:cloudinaryFolder})}catch(err){res.status(502).json({success:false,message:'Cloudinary rejected the configured credentials',code:err.http_code||err.error?.http_code||null})}}));
app.post('/api/uploads',upload.array('photos',8),asyncRoute(async(req,res)=>{if(!req.files?.length)return res.status(400).json({message:'Select at least one photo'});if(!process.env.CLOUDINARY_CLOUD_NAME||!process.env.CLOUDINARY_API_KEY||!process.env.CLOUDINARY_API_SECRET)return res.status(503).json({message:'Cloudinary is not configured'});try{const files=await Promise.all(req.files.map(async file=>{const dataUri=`data:${file.mimetype};base64,${file.buffer.toString('base64')}`;const result=await cloudinary.uploader.upload(dataUri,{folder:cloudinaryFolder,resource_type:'image'});return{url:result.secure_url,publicId:result.public_id}}));ok(res,files,'Photos uploaded')}catch(err){const details=err.error||err;console.error('Cloudinary upload failed:',{httpCode:details.http_code||err.http_code,message:details.message||err.message,name:details.name||err.name,providerError:details.error||null});res.status(502).json({success:false,message:'Cloudinary rejected the upload. Check Cloudinary credentials and account restrictions; the upload folder is read from CLOUDINARY_UPLOAD_FOLDER.',code:details.http_code||err.http_code||null,providerMessage:details.message||err.message||null})}}));
app.get('/api/products',asyncRoute(async(req,res)=>{const filter={isActive:true};if(req.query.category){const c=await Category.findOne({name:req.query.category});if(c)filter.category=c._id}const data=await Product.find(filter).populate('category','name').sort({createdAt:-1}).limit(100);ok(res,data)}));
app.get('/api/products/:slug',asyncRoute(async(req,res)=>ok(res,await Product.findOne({slug:req.params.slug,isActive:true}).populate('category','name'))));
app.post('/api/products',asyncRoute(async(req,res)=>{const category=await Category.findOne({name:req.body.category})||await Category.create({name:req.body.category,slug:req.body.category.toLowerCase().replace(/\s+/g,'-')});const p=await Product.create({...req.body,category:category._id,discount:req.body.originalPrice?Math.round((1-req.body.price/req.body.originalPrice)*100):0});ok(res,p,'Product created')}));
app.put('/api/products/:id',asyncRoute(async(req,res)=>ok(res,await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}))));
app.delete('/api/products/:id',asyncRoute(async(req,res)=>{await Product.findByIdAndDelete(req.params.id);ok(res,null,'Product deleted')}));
app.route('/api/categories').get(asyncRoute(async(req,res)=>ok(res,await Category.find({isVisible:true})))).post(asyncRoute(async(req,res)=>ok(res,await Category.create(req.body),'Category created')));
app.put('/api/categories/:id',asyncRoute(async(req,res)=>ok(res,await Category.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true}),'Category updated')));
app.delete('/api/categories/:id',asyncRoute(async(req,res)=>{await Category.findByIdAndDelete(req.params.id);ok(res,null,'Category deleted')}));
app.route('/api/coupons').get(asyncRoute(async(req,res)=>ok(res,await Coupon.find()))).post(asyncRoute(async(req,res)=>ok(res,await Coupon.create(req.body),'Coupon created')));
app.get('/api/users',asyncRoute(async(req,res)=>ok(res,await User.find())));
app.post('/api/orders',asyncRoute(async(req,res)=>{if(!req.body.items?.length)return res.status(400).json({message:'Order must contain products'});const items=[];for(const i of req.body.items){const p=await Product.findById(i.product);if(!p||p.stock<i.quantity)return res.status(400).json({message:`${p?.name||'Product'} is unavailable or out of stock`});items.push({product:p._id,name:p.name,quantity:i.quantity,size:i.size,color:i.color,price:p.price});p.stock-=i.quantity;await p.save()}const order=await Order.create({...req.body,items,orderNumber:`JW-${Date.now().toString().slice(-8)}`});ok(res,order,'Order placed')}));
app.get('/api/orders',asyncRoute(async(req,res)=>ok(res,await Order.find().populate('user','name email').sort({createdAt:-1}))));
app.put('/api/orders/:id/status',asyncRoute(async(req,res)=>ok(res,await Order.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true}),'Order status updated')));
app.post('/api/coupons/validate',asyncRoute(async(req,res)=>{const c=await Coupon.findOne({code:req.body.code?.toUpperCase(),isActive:true,expiry:{$gt:new Date()}});if(!c||req.body.total<c.minOrder)return res.status(400).json({message:'Invalid or expired coupon'});const discount=c.type==='percentage'?Math.min(req.body.total*c.value/100,c.maxDiscount||Infinity):c.value;ok(res,{code:c.code,discount})}));
app.get('/api/admin/dashboard',asyncRoute(async(req,res)=>{const [revenue,orders,products,users,pending,completed,lowStock,outOfStock]=await Promise.all([Order.aggregate([{$group:{_id:null,total:{$sum:'$total'}}}]),Order.countDocuments(),Product.countDocuments(),User.countDocuments(),Order.countDocuments({status:{$in:['Order Placed','Confirmed','Processing']}}),Order.countDocuments({status:'Delivered'}),Product.countDocuments({stock:{$gt:0,$lte:5}}),Product.countDocuments({stock:0})]);ok(res,{revenue:revenue[0]?.total||0,orders,products,users,pending,completed,lowStock,outOfStock})}));
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({success:false,message:err.message||'Something went wrong'})});
app.use('/api',(req,res)=>res.status(404).json({success:false,message:'API endpoint not found'}));
mongoose.connect(process.env.MONGODB_URI).then(()=>app.listen(process.env.PORT||5000,'0.0.0.0',()=>console.log(`Jaya API running on ${process.env.PORT||5000}`))).catch(e=>{console.error(e);process.exit(1)});
