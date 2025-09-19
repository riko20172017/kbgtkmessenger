const express = require('express') 
const app = new express()

const PORT = 7000
app.listen(PORT, ()=>{console.log(`Server started on ${PORT} port`)})
