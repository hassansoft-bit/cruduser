//import modules
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const Article = require('./modeles/article.modele')



dotenv.config()
const PORT = process.env.port
const URL_mongodb = process.env.URL_mongodb

mongoose.connect(URL_mongodb)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.log("Error connecting to MongoDB:", err))
//database



const app = express()

app.use(express.json())

app.use(morgan('combined'))
app.use(cors())

//GET ALL USRES
app.get('/api/users',(req,res)=>{
    res.json(db_users)
})

//CREATE USER
app.post('/api/articles',((req,res)=>{
const {title, content, author, likes} = req.body
try {
    const newArticle = new Article()
    newArticle.title = title
    newArticle.content = content
    newArticle.author = author
    newArticle.likes = likes
     newArticle.save()


    res.json({message: "Article created successfully", data: newArticle})
} catch (error) {
    res.status(500).json({message: "Error creating article", error: error.message})
   
}
}))

//GET ONE USER
app.get('/api/user/:id',(req,res)=>{
    const id = parseInt(req.params.id)
    const user = db_users.find(u => u.id === id)
    res.json(user)
})
//UPDATE USER
app.put('/api/user/:id',(req, res)=>{
    
    const id = parseInt(req.params.id)
    // methode 01
    // const {username, photo, email, password} = req.body
    //  const dbUser = db_users.find(u => u.id === id)
    // dbUser.username = username
    // dbUser.photo = photo
    // dbUser.email = email
    // dbUser.password = password
    
    // methode 02
    db_users[id] = {id, ...req.body}
    const dbUser = db_users.find(u => u.id === id)
    
    res.json(dbUser)
})
//DELETE USER
app.delete('/api/user/:id',(req,res)=>{
    const id  = parseInt(req.params.id)
    const deletedUser = db_users[id]
    db_users.splice(id, 1)
    res.json({message : "user deleted ssucessfully",data: deletedUser})
})








app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT} http://localhost:${PORT}`);
})