const express = require('express');
const router = express.Router(); //make routing
const{Listrepoter,Listdetail,addrepoter,Listrepoters,deletedit}=require('../Controller/repoter_controller');
router.get('/list', Listrepoter);//get api using router
router.get('/detail/:id',Listdetail)
router.post('/add',addrepoter);
router.put('/edit/:id',Listrepoters);
router.delete('/delete/:id',deletedit);
module.exports=router;

