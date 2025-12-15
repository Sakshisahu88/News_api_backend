const express = require('express');
const router = express.Router();
const {commentlist,commentadd,commentput,commentdelete,commentdetail} = require('../Controller/comment_controller');
router.get('/list/:id',commentlist);
router.post('/add',commentadd)
router.put('/edit/:id',commentput)
router.delete('/delete/:id',commentdelete)
router.get('/detail/:id',commentdetail)//detail
module.exports=router;