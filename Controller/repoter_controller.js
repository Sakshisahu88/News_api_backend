const Repoter = require('../Models/repoter_models');

const jwt = require("jsonwebtoken");
global.JWT_SECRET = "mySecret123";//JWT

const Listrepoter = async(req , res)=>{ //api get
    try {
        const repotes = await Repoter.find();
        res.status(200).json(repotes);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const Listdetail = async(req , res)=>{ //api detail
    try {
        const search = await Repoter.findById(req.params.id);
        res.status(200).json(search);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const addrepoter = async(req , res)=>{ //api post
    try {
        console.log(req.user.repoterId);
        console.log(req.user.Email);
        console.log(req.user.Name);
        const research = await Repoter.create(req.body);
        res.status(200).json(research);

    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const Listrepoters = async(req , res)=>{ //api put
    try {
        const rsearch = await Repoter.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).json(rsearch);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const deletedit= async(req , res)=>{ //api delete
    try {
        const searching = await Repoter.findByIdAndDelete(req.params.id);
        res.status(200).json(searching);
    } catch (error) {
        res.status(500).json({'msg':error});
        console.log(error);

    }
}
const logined = async(req , res)=>{
    try {
        const {Email, Password}=req.body;
        const logging = await Repoter.findOne({Email:Email});
        const token = jwt.sign({
             repoterId: logging._id,
             Email: logging.Email,
             Name:logging.Name

            }, JWT_SECRET, { //JWT sign
      expiresIn: "24h",
    });

       //  res.status(200).json(logging);
       res.status(200).send({ token : token, repoter:logging });

    } catch (error) {
         res.status(500).json({'msg':error});
        console.log(error);
    }
}

module.exports={
    Listrepoter,Listdetail,addrepoter,Listrepoters,deletedit,logined
};
