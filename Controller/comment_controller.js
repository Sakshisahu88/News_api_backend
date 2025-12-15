const Comment = require('../Models/comment_model');
const commentlist = async(req,res)=>{
    try {
        const getapis = await Comment.find({Article_id:req.params.id});
        res.status(200).json(getapis);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
};
const commentadd = async(req,res)=>{
    try {
        const addapis = await Comment.create(req.body);
        res.status(200).json(addapis);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
};
const commentput = async(req,res)=>{
    try {
const editapis = await Comment.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(editapis);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
};
const commentdelete = async(req,res)=>{
    try {
       const deleteapis = await Comment.findByIdAndDelete(req.params.id);
        res.status(200).json(deleteapis);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
};
const commentdetail = async(req,res)=>{
    try {
        const detailapis = await Comment.findById(req.params.id);
        res.status(200).json(detailapis);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
};
module.exports={commentlist,commentadd,commentput,commentdelete,commentdetail};