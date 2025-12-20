const express = require('express');
const auth = require('../middleware/auth.middleware');
const router = express.Router(); //make routing
const{Listrepoter,Listdetail,addrepoter,Listrepoters,deletedit,logined}=require('../Controller/repoter_controller');
router.get('/list',auth, Listrepoter);//get api using router
router.get('/detail/:id',auth,Listdetail)
router.post('/add',auth,addrepoter);
router.put('/edit/:id',auth,Listrepoters);
router.delete('/delete/:id',auth,deletedit);
router.post('/login',logined);

module.exports=router;

