const mongoose = require('mongoose');
const articleSchema = new mongoose.Schema({
    title:{type:String},
    contant:{type:String},
    Image:{type:String},
    author:{type:String},
    category:{type:String},
    date:{type:Date}
});
const Article = mongoose.model('Article',articleSchema);
module.exports=Article;