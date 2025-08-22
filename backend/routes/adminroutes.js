const express = require('express')

const router = express.Router()

// localhost:8020/admin/

// router.get('/',(req,res) => {
//  res.send("admin default page")
// })

const { admindefault, adminhome, adduser, showusers, edituser, deleteuser } = require('../controllers/admincontroller')
router.get('/',admindefault)
// localhost:8020/user/home

router.get('/home',adminhome)


router.get('/adduser', adduser)

router.post('/adduser', adduser)

router.get('/showusers', showusers)

router.get('/edituser/:uid', edituser)
router.patch('/edituser/:uid', edituser)
router.delete('/deleteuser/:uid', deleteuser)

module.exports = router