const mongoose = require('mongoose')
const {Schema} = mongoose

const articleSchema = new Schema({
    title: String,
    content: String,
    author: String, 
    likes: Number 

})

const Article = mongoose.model('Article', articleSchema)

module.exports = Article    
