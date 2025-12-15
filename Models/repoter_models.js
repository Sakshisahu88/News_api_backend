const mongoose=require('mongoose');
const RepoterSchema=new mongoose.Schema({
    Name:{type:String},
    Age:{type:String},
    Email:{type:String},
    Password:{type:String},
    Mobilno:{type:String}
});
const Repoter = mongoose.model('Repoter',RepoterSchema);
module.exports=Repoter;