const  express = require("express");

const app = express();
const PORT = process.env.PORT || require("./configs/port.js");

app.use(express.urlencoded({extended:false}));

app.use("/newuser",require("./routes/newuser"));
app.use("/login",require("./routes/login"));
app.get("/",(req,res)=>{
    res.send("oi");
})

app.use((req,res)=>{res.sendStatus(404)});

app.listen(PORT,()=>{console.log(`The server is running on ${PORT} port`)});