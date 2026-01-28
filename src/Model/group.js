import mongoose from 'mongoose';

const GroupSchema = new mongoose.Schema({
    name : {
        type:String,
         required:true
        },
    description : {
        type:String
    },
    adminEmail: {
        type:String,
        required:true
    },
    memberEmail: {
        type:[String],
    },
    thumbnail:{
        type:String
    },
    paymentStatus:{
        amount:{
            type:Number,
            default:0
        },
        currency:{
            type:String,
            default: 'INR'
        },
        isPaid:{
            type:Boolean, 
            default: false
        },
        date: {type:Date,
             default:Date.now
             }
    }
});
export default mongoose.model('Group',GroupSchema);

