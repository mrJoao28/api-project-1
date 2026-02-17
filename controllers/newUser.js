const path = require("path");
const fs = require("fs");
const fsPromisses = require("fs").promises
const bcrypt = require("bcrypt");

const DB = {
    users: require("../data/users.json"),
    setNewUser : function (data) {
        this.users = data;
    }
}

const newUser = async (req,res) =>{
    const user = req.body.userName;
    const pwd = req.body.password;
    if (!user || !pwd) {
        return res.sendStatus(401).send("Precia adicionar o usuario e a senha")
    } 
    const duplicates = DB.users.find(person=>person.userName === user);
    console.log(duplicates)
    if (duplicates) {
        res.sendStatus(409);
        res.json({"message":"usuario já cadastrado"});
        console.log("ja criado")
    }
    try {
    const pwdHash = await bcrypt.hash(pwd,10);
    const otherUser = DB.users;
    const userNew = {"userName":user,"password":pwdHash};
    DB.setNewUser([...otherUser,userNew]);
       await fsPromisses.writeFile(path.join(__dirname,"..","data","users.json"),JSON.stringify(DB.users),(err)=>{
        if (err){
            res.sendStatus(500)
            console.log("erro")
        } else{
            console.log("criada")
            res.status(200).send("conta criada");
        }
    })
} catch(err){
    console.log(err);
    res.sendStatus(400);
}

}
 
module.exports = {newUser};