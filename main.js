// const fs = require('node:fs');
// const http = require('node:http');
// const path = require('node:path');
// let users=[{id:1,email:"mizooo",password:"1234"}];


// const server = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ method, url });

//     if (url === '/' && method === 'GET') {
//         res.writeHead(200, { 'content-type': 'text/html' });
//         res.write("<h1>Landing page</h1>");
//         res.end();

//     } else if (url === '/signup' && method === 'POST') {
// let data ="";
// req.on("data",(chunk)=>
//     {

// data+=chunk;
//     })
//     req.on("end",()=>
//         {

//     const{email,password}=(JSON.parse(data));
//    console.log(email,password);

//    const checkUser=users.find(user=>
//     {
//       return  user.email===email
//     })

//     if(checkUser)
//         {
//             res.writeHead(401, { 'content-type': 'application/json' });
//             res.write(JSON.stringify({ message: "User already exists" }));
//             res.end();
//             return; 
//         }
// users.push({id:users.length+1,email,password});
//         res.writeHead(201, { 'content-type': 'application/json' });
//         res.write(JSON.stringify({ message: "Done" }));
//         res.end();

//         })

//     } else if(url==="/blogs" && method==="GET")
//     {
//         const readStream = fs.createReadStream(path.resolve("index.json"), { encoding: 'utf-8',highWaterMark:8});
//       res.writeHead(200, { 'content-type': 'application/json' });

//     //     readStream.on("data",(chunk)=>
//     //         {
//     //             res.write(chunk);
//     //         })
//     //  readStream.on("end",()=>
//     //         {
//     //             res.end();
//     //         })
//     readStream.pipe(res);
// }
    
//     else {
//         res.writeHead(404, { 'content-type': 'text/html' });
//         res.write("<h1>Invalid application routing</h1>");
//         res.end();
//     }
// });

// server.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });

// server.on("error", (err) => {
//     console.error('Server error:', err);
// });




// Assignment (3) ;

// / const fs = require('node:fs');
// const http = require('node:http');
// const path = require('node:path');



// q1 ==>

// const fs= require("node:fs");
// const path=require("node:path");
// const filePath=path.resolve("./example.txt");

// const readStream=fs.createReadStream(filePath,{encoding:"utf-8",highWaterMark:8});

// readStream.on("data",(chunk)=>
//     {
//         console.log(chunk);
//     })
//  readStream.on("end",()=>
//      {
//          console.log("File reading completed");
//      });   



//q2==>
// const fs = require('node:fs');
// const path = require('node:path');  
// const filePath = path.resolve("./example.txt");
// const desPath=path.resolve("./copy.txt");
// const readStream=fs.createReadStream(filePath,{encoding:"utf-8",highWaterMark:8});
// const writeStream=fs.createWriteStream(desPath)
// readStream.on("data",(chunk)=>
//     {
//         console.log(chunk);
//         writeStream.write(chunk)
//     })
//  readStream.on("end",()=>
//      {
//          console.log("File reading completed");
//      });   


//q3==>

// const {Gzip}=require("zlib");
// const zip= createGzip();
// const fs=require("node:fs");
// const path=require("node:path");

// const readStream=fs.createReadStream(path.resolve("./example.txt"));
// const writeStream=fs.createWriteStream(path.resolve("./example.txt.gz"));

// readStream.pipe(zip).pipe(writeStream);

//q4==>

    const http=require("node:http");
   const fs=require("node:fs");
   const path=require("node:path");
   const USERS_FILE = path.resolve('./users.json');
       const port=3000;

function readUser()
{
        if (!fs.existsSync(USERS_FILE)) {
        return [];
    }
 
    const data=fs.readFileSync(USERS_FILE,{encoding:"utf-8"});
    if (!data.trim()) {
        return [];
    }
    return JSON.parse(data);
}
function writeUsers(users)
{
    fs.writeFileSync(USERS_FILE,JSON.stringify(users));
}


const server=http.createServer((req,res)=>
{
const {url,method}=req;
console.log({url,method});

  if (url === '/' && method === 'GET') 
    {
        res.writeHead(200, { 'content-type': 'text/html' });
        res.write("<h1>Landing page</h1>");
        res.end();
    }

else if (url==="/user" && method==="POST")
{
    let data="";

req.on("data",(chunk)=>
    {
data+=chunk;
    })

    req.on("end",()=>
        {

            const{email,password}=JSON.parse(data);
            const user= readUser()
            const checkUser=user.find(user=>
                {
                    return user.email===email
                })

                if(checkUser)
                    {
                        res.writeHead(401,{"content-type":"application/json"});
                        res.write(JSON.stringify({message:"User already exists"}));
                        res.end();
                        return;
                    }
 const newUser = {
                id: Date.now(),
                email,
                password
            };

            user.push(newUser);

            writeUsers(user);

            res.writeHead(201, { 'content-type': 'application/json' });
            res.end(JSON.stringify({ message: "User created" }));

        })
}
else if(url.startsWith("/user/") && method==="GET")
    {
    const id=Number(url.split("/")[2]);
    const user=readUser().find(user =>
    {
       return  user.id===id
    })
   if(!user)
    {
        res.writeHead(404,{"content-type":"application/json"});
        res.write(JSON.stringify({message:"User not found"}));
        res.end();
        return;
    }

    res.writeHead(200,{"content-type":"application/json"}); 
    res.write(JSON.stringify(user));
    res.end();
    }

else if(url.startsWith("/user/") && method==="PATCH")
    {
const id=Number(url.split("/")[2]);

let data="";

req.on("data",(chunk)=>
    {
data+=chunk;
    })


const user=readUser();
const theTargetUserIndex=user.findIndex(user=>
    {
        return user.id===id
    })

if(theTargetUser===-1)
    {
        res.writeHead(404,{"content-type":"application/json"});
        res.write(JSON.stringify({message:"User not found"}));
        res.end();
        return;
    }

user[theTargetUserIndex]={...user[theTargetUserIndex],...JSON.parse(data)};
writeUsers(user);

res.writeHead(200,{"content-type":"application/json"});
res.write(JSON.stringify({message:"User updated"}));
res.end();
    }


else if (url.startsWith("/user/") && method==="DELETE")
    {
    const id=Number(url.split("/")[2]);
    const users=readUser();

    const filteredUsers=users.filter(user=>
        {
            return user.id!==id
        });

  if(users.length===filteredUsers.length)
    {
        res.writeHead(404,{"content-type":"application/json"});
        res.write(JSON.stringify({message:"User not found"}));
        res.end();
        return;
    }

writeUsers(filteredUsers);

res.writeHead(200,{"content-type":"application/json"});
res.write(JSON.stringify({message:"User deleted"}));
res.end();
    }
 else if (url === '/user' && method === 'GET') {
        const users = readUsers();
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify(users));
    }
    else {
        res.writeHead(404, { 'content-type': 'text/html' });
        res.end("<h1>Invalid application routing</h1>");
    }
});


server.on("error",()=>
    {
        if(error==="EADDRINUSE")
            {
                ++port;
                server.listen(port);
                return;
            }
        console.log("erorr")
    })

server.listen(port,()=>
{
 console.log(`Server is running on port ${port}`);
});



// Part 3: 

// 1-The Event Loop is the mechanism that allows Node.js to perform non-blocking asynchronous operations by offloading tasks to the system and executing callbacks when tasks finish.

// 2) What is Libuv?

// Libuv is a C++ library used by Node.js to handle asynchronous I/O operations, thread pool management, timers, and the event loop implementation.

// 3) How does Node.js handle async operations?

// Time consuming operations are delegated to Libuv or the OS. Once completed, their callbacks are placed in queues to be executed by the Event Loop.

// 4) Call Stack vs Event Queue vs Event Loop

// Call Stack: Executes synchronous code.

// Event Queue: Holds callbacks waiting to be executed.

// Event Loop: Monitors the stack and pushes callbacks from queues to the stack.

// 5) Node.js Thread Pool

// Used for heavy operations (fs, crypto, zlib). Size is set using:

// UV_THREADPOOL_SIZE=8 node server.js
// 6) Blocking vs Non-Blocking Code

// Blocking: Stops execution .

// Non-blocking: Uses callbacks/promises and allows other code to run