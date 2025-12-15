const express = require('express');
const router = express.Router(); //make routing
const{ Listarticle,addArticle,putedit,deletedit,Listdetail}=require('../Controller/article_controller');

router.get('/list', Listarticle);//get api using router
router.get('/detail/:id',Listdetail)//detail
router.post('/add',addArticle);
router.put('/edit/:id',Listarticle);
router.delete('/delete/:id',deletedit);
module.exports=router;

