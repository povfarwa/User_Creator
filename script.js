const express = require('express')
const app = express()
const userModel = require('./userModel')
const path = require('path')

app.set("view engine" , "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname , 'public')))

app.get('/', (req , res) => {
  res.render("index")
})

app.get('/read', async (req , res) => {
let users = await userModel.find()
  res.render("read" , {users})
})

app.get('/delete/:id', async (req , res) => {
let users = await userModel.findOneAndDelete({_id: req.params.id})
  res.redirect("/read")
})

app.get('/edit/:id', async (req, res) => {
  let user = await userModel.findById(req.params.id)
  res.render('edit', { user })
})

app.post('/update/:id', async (req, res) => {
  let { name, email, image } = req.body

  await userModel.findByIdAndUpdate(
    req.params.id,
    {
      name,
      email,
      image
    }
  )

  res.redirect('/read')
})


app.post('/create', async (req, res) => {

  let { name, email, image } = req.body

  let createUser = await userModel.create({
    name,
    email,
    image
  })

  res.redirect('/read')   // better UX
})

app.listen(3000)
