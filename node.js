const http=require('http')
const port=8000
const server=http.createServer((req,res)=>{
  res.write("Server created")
  res.end()

})
server.listen(port,()=>{
  console.log(`Server is running on http://127.0.0.1:${port}`)
})


