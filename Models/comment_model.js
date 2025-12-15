const mongoose = require('mongoose');
const CommentSchema = new mongoose.Schema({
    Article_id:{type:mongoose.Schema.Types.ObjectId,ref:'Article',required:true},
    Username:{type:String},
    Comment:{type:String}
});
const Comment = mongoose.model('Comment',CommentSchema)
module.exports=Comment;

