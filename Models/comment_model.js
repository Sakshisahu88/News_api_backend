const mongoose = require('mongoose');
const CommentSchema = new mongoose.Schema({
    Article_id:{type:mongoose.Schema.Types.ObjectId,ref:'Article',required:true},
    Username:{type:String},
    Comment:{type:String},
    settings: {type: Map, of: String
},
role: {
  type: String,
  enum: ["admin", "user", "trainer"],
  default: "user"
},
commentdate: { type: Date},
 password: {
      type: String,
     required: true,
      select: false
    },
     isActive: {
      type: Boolean,
      default: true
    },
    orders: [
  {
    productName: String,
    qty: Number,
    price: Number
  }
],
address: {
  city: String,
  pincode: Number
},
profile: {
  dob: Date,
  gender: String
},
RepoterId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Repoter"
},
metaData: {
  type: mongoose.Schema.Types.Mixed
},
fileData: {
  type: Buffer
},
imageUrl: {
  type: String
},
amount: {
  type: mongoose.Schema.Types.Decimal128
},
settings: {
  type: Map,
  of: String
},












   







},{
    timestamps: true
  }
);
const Comment = mongoose.model('Comment',CommentSchema)
module.exports=Comment;

