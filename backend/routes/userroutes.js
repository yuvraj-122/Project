const express = require('express')

const router = express.Router()

// localhost:8020/user/

// router.get('/',(req,res) => {
//  res.send("user default page")
// })

const { userdefault, userhome} = require('../controllers/usercontroller')
router.get('/',userdefault)
router.get('/home', userhome)

module.exports = router
// localhost:8020/user/home

// router.get('/home',(req,res) => {
//  res.send("user HOME page")
// })


// const { admindefault, adminhome} = require('./controllers/admincontroller')
// router.get('/', admindefault)

// router.get('/home', adminhome)


// module.exports = router