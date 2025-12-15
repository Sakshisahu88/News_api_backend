const Article = require('../Models/article_model');
const Listarticle = async(req , res)=>{ //api
    try {
        const articles = await Article.find();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const addArticle = async(req,res)=>{
    try {
        const posts= await Article.create(req.body);
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
}
const putedit = async(req,res)=>{
     try {
        const puts= await Article.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(puts);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
}
const deletedit = async(req,res)=>{
     try {
        const deletes= await Article.findByIdAndDelete(req.params.id);
        res.status(200).json(deletes);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
}
const Listdetail = async(req,res)=>{
     try {
        const details= await Article.findById(req.params.id);
        res.status(200).json(details);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);
    }
}

module.exports={
    Listarticle,addArticle,putedit,deletedit,Listdetail
}
