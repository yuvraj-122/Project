const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    username: {type: String, required: true},
    password: {type: String, required: true},
    emailid: {type: String, required: true, unique: true},
    isActive : {type: Boolean, required: true, default: true },
    hasrole: {type:String, enum:["admin","user"], default: 'user'},
    regdata: {type: Date, required: true, default: Date.now},
    profilepic: {type: String}
})

const adminmodel = mongoose.model('users', schema)

module.exports = adminmodel