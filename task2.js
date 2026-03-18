const path=require('path')
const fs=require('fs')
const EventEmitter=require('events')
const emitter=new EventEmitter()
const os= require('os')
const Mypath=__filename
//Q1.

// function getpath(){
//     console.log({
//file:__filename,
//dir:__dirname})
// })

//}
// getpath()

//Q2
// console.log(path.basename(Mypath))

// Q3:
// function createPath(ob){
//     dir=ob.dir
//     name=ob.name
//     ext=ob.ext
    
//    console.log( path.join(dir,name+ext))
// }
// createPath({ dir: "/folder", name: "app", ext: ".js"})

// function createPath(ob){
// const{dir,name,ext}=ob
//    console.log( path.join(dir,name+ext))
// }
// createPath({ dir: "/folder", name: "app", ext: ".js"})


//Q4:
// function ext(Mypath){
//     console.log(path.extname(Mypath))
// }
// ext(Mypath)

//Q5:
//console.log(path.parse(Mypath))

//Q6:
// console.log(path.isAbsolute(Mypath))


//Q7:
//console.log(path.join('eman','gamal','file.txt'))

//Q8:
//console.log(path.resolve("aa/pp.html"))


//Q9:
//console.log(path.join('auto/yy','ww/rr/mo.txt'))

//Q10:
// fs.unlink('test.txt',(err)=>{
//     if(err){
//         console.log(err)
//         return
//     }
//     console.log('file deleted')
// })

//Q11:
// fs.mkdirSync('./Myfolder3')
// console.log('folder created successfully')

//Q12:
// emitter.on("start",()=>{
//     console.log("Welcome event triggered")
// })
// emitter.emit("start")

//Q13:
// emitter.on("Login",(username)=>{
//     console.log(`login successfully with username:${username}`)
// })
// emitter.emit("Login","Eman")


//Q14:
// try{
//     const data=fs.readFileSync('./Myfolder3/test.txt','utf8')
//     console.log(data)
// }catch(err){
//     console.log(err)
// }

//Q15:
// fs.writeFile('./Myfolder3/test.txt',"Hello this will erase the past content",(err)=>{
//     if(err){
//         console.log(err)
//         return
//     }
// })


//Q16:
// if(fs.existsSync('./Myfolder3/test.txt')){
//     console.log("File exists")
// }else{
//     console.log("File isn't exist")
// }

//Q17:
// console.log(os.platform() , os.arch())

