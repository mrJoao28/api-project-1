const DB = {
    users: require("../data/users.json"),
    setNewUser : function (data) {
        this.users = data;
    }
}
const bcrypt = require("bcrypt");
const login = async function (req,res) {
    const user = req.body.userName;
    const pwd = req.body.password;
    if (!user || !pwd) return res.status(409).send("digite o usuario e a senha");
    const checkLogin  = DB.users.find(person=>person.userName===user)
    if (!checkLogin) return res.status(409).send("usuario nao existe");
    if (await bcrypt.compare(pwd,checkLogin.password)) {
        return res.status(200).send("conta acessada");
    } else{
        return res.status(409).send("senha errada");
    }
}
module.exports = {login}