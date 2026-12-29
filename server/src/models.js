import mongoose from 'mongoose';
const { Schema } = mongoose;
const timestamps = { timestamps: true };
const imageSchema = new Schema({ url: { type: String, required: true }, publicId: String, _id: false });
export const Category = mongoose.model('Category', new Schema({ name: { type: String, required: true, unique: true }, slug: { type: String, required: true, unique: true }, image: String, isVisible: { type: Boolean, default: true } }, timestamps));
export const Product = mongoose.model('Product', new Schema({
    name: { type: String, required: true }, slug: { type: String, required: true, unique: true }, description: { type: String, required: true },
    sku: { type: String, required: true, unique: true }, category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    price: { type: Number, required: true, min: 0 }, originalPrice: { type: Number, required: true, min: 0 }, discount: { type: Number, default: 0, min: 0, max: 100 },
    sizes: [{ type: String }], colors: [{ type: String }], images: [imageSchema], stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 }, numReviews: { type: Number, default: 0 }, featured: Boolean, trending: Boolean, isActive: { type: Boolean, default: true },
    specifications: String
}, timestamps));
export const User=mongoose.model('User',new Schema({
    name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},addresses:[{name:String,mobile:String,address:String,city:String,state:String,pinCode:String}]
},timestamps));
export const Order=mongoose.model('Order',new Schema({
    orderNumber: { type: String, unique: true }, user: { type: Schema.Types.ObjectId, ref: 'User' }, items: [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, name: String, quantity: Number, size: String, color: String, price: Number }],
    shippingAddress:{name:String,mobile:String,email:String,address:String,city:String,state:String,pinCode:String},paymentMethod:{type:String,enum:['COD'],default:'COD'},paymentStatus:{type:String,enum:['Pending'],default:'Pending'},couponCode:String,
    status:{type:String,enum:['Order Placed','Confirmed','Processing','Shipped','Out for Delivery','Delivered','Cancelled'],default:'Order Placed'},total:{type:Number,required:true,min:0}
}, timestamps));
export const Coupon = mongoose.model('Coupon', new Schema({ code: { type: String, required: true, unique: true, uppercase: true }, type: { type: String, enum: ['percentage', 'fixed'], default: 'percentage' }, value: Number, minOrder: Number, maxDiscount: Number, expiry: Date, isActive: { type: Boolean, default: true } }, timestamps));
