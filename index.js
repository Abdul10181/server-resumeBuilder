//1.Import json-server
const jsonServer = require('json-server')

//2.Create an instance of json-server
const server = jsonServer.create()

//3.Create a middleware
const middleware = jsonServer.defaults()

//4.Create router
const router=jsonServer.router('db.json')

//5.Use middleware and router in the serve
server.use(middleware)
server.use(router)

//6.Define port
const PORT = 3000 || process.env.PORT

//7.Start the server and listen on defined port
server.listen(PORT,()=>{
    console.log(`Server is loaded in the Port ${PORT}`);
})