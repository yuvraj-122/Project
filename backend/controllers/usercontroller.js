const userdefault = function(req,res){
    res.send("user default conteroller...")

}
const userhome = function(req,res){
    res.send("user HOME conteroller...")

}
module.exports = { userdefault, userhome }

