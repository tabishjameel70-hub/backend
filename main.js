// const fs = require('node:fs');
// fs.writeFile("hey.txt","iam writing nodejs",function(err){
//     if(err) console.error(err);
//     else console.log('done');
// })
// fs.appendFile("hey.txt", "whatr you doing",function(err){
//     if(err) console.error(err);
//     else console.log('done');
// })
// fs.rename("hey.txt","tabish.txt",function(err){
//     if(err) console.error(err);
//     else console.log('done');
// })
// fs.copyFile("tabish.txt","./copy/chacha.txt",function(err){
//     if(err) console.error(err);
//     else console.log('done');
// })
// fs.unlink("hey its me", function (err) {
//     if (err) console.error(err);
//     else console.log('done');
// })
// fs.mkdir("mak", { recursive: true },function (err) {
//     if (err) console.error(err);
//     else console.log('done');
// })
// fs.writeFile("mak/mak.txt","hi its mak",function (err) {
//     if (err) console.error(err);
//     else console.log('done');
// })
// fs.readdir("mak",function (err) {
//     if (err) console.error(err);
//     else console.log('done');
// })
// fs.readFile("my_folder/mak.txt", "utf8", function (err, data) {
//   if (err) console.error(err);
//   else console.log(data); 
//   // Output: "hi its mak"
// });
// console.log("hi iam tabish");
// const express = require('express');
// const app = express()
// const port = 3000
// app.use(function(req,res,next){
//   console.log("middleware chala")
//    next()
// })
// app.get('/', (req, res) => {
//   res.send('Hello tbish!')
// })
// app.get('/profile', (req, res, next) => {
//   return next(new Error("somethign went wrong"));
//   res.send('Hello wasy')
// })
// app.use((err, req, res, next) => {
//    console.error(err.stack)
//    res.status(500).send('Something broke!')
// })
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })


// const express = require('express');
// const app = express();
// const Path = require('path');
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(Path.join(__dirname,'public')))
// app.set('view engine', 'ejs');
// app.get('/', (req, res) => {
//   res.render('index');
// })
// // without dynamic you have to write million of rotes for every user!
// app.get('/profile/tabish', (req, res) => {
//   res.send('chl rh ah gandu');
// })
// // with route you just set the property and got t!
// app.get('/profile/:username', (req, res) => {
//   const name = req.params.username;
//   res.send(`chl rh h ${name}`);
// })
// app.listen(3000, function () {
//   console.log('its running');
// })

// ....................................................................................................
// const express = require('express');
// const app = express();
// const path = require('path')
// const fs = require('fs');
// app.set('view engine', 'ejs');
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, 'public')));

// app.get('/', (req, res) => {
//   fs.readdir(`./files`, (err, files) => {
//     res.render('index', { files: files });
//   })
// })
// app.get('/files/:filename', (req, res) => {
//   fs.readFile(`./files/${req.params.filename}`, "utf-8", function (err, fileData) {
//     res.render('show', {
//       filename: req.params.filename,
//       filedata: req.params.fileData
//     });
//   })
// })
// app.get('/edit/:filename', (req, res) => {
//   res.render('edit',{filename: req.params.filename});
// })
// app.post('/edit', (req, res) => {
//  fs.rename(`./files/${req.body.previous}`,`./files/${req.body.new}`,function(err){
//   res.redirect('/');
//  })
// })
// app.post('/create', (req, res) => {
//   fs.writeFile(`./files/${req.body.title.split('').join('')}.txt`, req.body.details, function (err) {
//     res.redirect('/');
//   })
// })
// app.listen(3000);

// const express = require('express');
// const app = express();
// app.use(express.json());
// const path = require('path');
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// const fs = require('fs');
// app.set('view engine', 'ejs');

// app.get('/', (req, res) => {
//   fs.readdir('./journals', (err, file) => {
//    let journal = file.map((filename)=>{
//      let desc = fs.readFileSync(`./journals/${filename}`,'utf-8');
//      return{
//       title: filename,
//       details: desc
//      }
//    })
//     res.render('index',{journal: journal})
//   })
// })

// app.get('/journals/:filename',(req,res)=>{
//   fs.readFile(`./journals/${req.params.filename}`,'utf-8',function(err,fileData){
//     res.render('show',{
//      filename: req.params.filename, // Passing the title
//       fileData: fileData
//     })
//   })
// })
// app.get('/edit/:filename', (req, res) => {
//     res.render('edit', { filename: req.params.filename });
// });
// app.post("/create", (req, res) => {
//   const title = req.body.title ? req.body.title.split(' ').join('') : 'default';
//   fs.writeFile(`./journals/${req.body.title.split('').join('')}.txt`, req.body.details, function (err) {
//     res.redirect('/');
//   })
// })

// app.listen(3000);

// const express = require('express');
// const mongoose = require('mongoose');
// const app = express();
// const userModel = require('./usermodel');
// app.get('/', (req, res) => {
//   res.send('hello')
// })
// app.get('/create', async (req, res) => {
//   let createdUser = await userModel.create({
//     name: 'tabisha',
//     username: 'tabisha70',
//     email: 'tabishajameel62@gmail.com'
//   })
//   res.send(createdUser);
// })
// app.get('/update', async(req, res) => {
//   let updatUser = await userModel.findOneAndUpdate({ name: 'tabish' }, { name: 'abdullah' }, { new: true });
//   res.send(updatUser)
// })
// app.get('/read', async(req, res) => {
// let readUser = await userModel.find();
// res.send(readUser);
// })
// app.get('/read1', async(req, res) => {
// let readUser = await userModel.find({name: "tabish"});
// res.send(readUser);
// })
// app.get('/delete', async(req, res) => {
// let DelUser = await userModel.findOneAndDelete({name: "abdullah"});
// res.send(DelUser);
// })
// app.listen(3000)


// const express = require('express');
// const app = express();
// const Path = require('path');
// const userModel = require('./models/user')
// app.use(express.json());
// app.use(express.urlencoded({extended:true}));
// app.use(express.static(Path.join(__dirname, 'public')))
// app.set('view engine','ejs')
// app.get('/', (req, res) => {
//   res.render('index')
// })
// app.get('/read', async(req, res) => {
//   const users = await userModel.find();
//   res.render('read',{users})
// })
// app.post('/create', async(req, res) => {
//   let {name,password,email} = req.body;
//   const userdata = await userModel.create({
//     name,
//     password,
//     email
//   })
//   res.redirect('/read');
// })
// app.get('/delete/:name', async(req,res)=>{
//   let deluser = await userModel.findOneAndDelete({name:req.params.name});
//   res.redirect('/read');
// })
// app.get('/updateName', (req,res)=>{
//   res.render('update',{user:{name: ''}});
// })
// app.post('/updateName', async (req, res) => {
//     let { name, Newname } = req.body;
//     let UpdatedUser = await userModel.findOneAndUpdate(
//         { name: name },
//         { name: Newname },
//         { new: true }
//     );
//     res.render('update', { user: UpdatedUser });
// });
// app.listen(3000)

// const express = require('express');
// const path = require('path');
// const app = express();
// const userModel = require('./models/user');
// const user = require('./models/user');
// app.use(express());
// app.use(express.json())
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// app.set('view engine', 'ejs');

// app.get('/', (req, res) => {
//   res.render('index');
// })
// app.post('/create', async (req, res) => {
//   const { Image, Name, Username, Email, Pass } = req.body;
//   const creatUserProfile = await userModel.create({
//     image: Image,
//     name: Name,
//     username: Username,
//     email: Email,
//     pass: Pass
//   })
//   res.redirect('/read');
// })
// app.get('/read', async (req, res) => {
//   const Users = await userModel.find();
//   res.render('read', { Users });
// })
// app.get('/update/:username', async (req, res) => {
//     let user = await userModel.findOne({ name: req.params.name });
//     res.render('update', { user });
// });
// app.post('/update', async (req, res) => {
//   let user = await userModel.findOne();
//   res.render('update',{user})
// });
// app.get('/delete/:name',async(req,res)=>{
//   let userDel = await userModel.findOneAndDelete({name:req.params.name});
//  res.redirect('/read');
// })

// app.listen(3000);

// const cookieParser = require('cookie-parser');
// const express = require('express');
// const app = express();
// const Path = require('path');
// const userModel = require('./models/user');
// app.use(cookieParser());
// app.set('view engine', 'ejs');
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(Path.join(__dirname, 'public')))
// var jwt = require('jsonwebtoken');
// const bcrypt = require('bcrypt');
// const user = require('./models/user');
// app.get('/', (req, res) => {
//   res.render('index')
// })
// app.post('/create', (req, res) => {
//   let { username, email, pass, age } = req.body;
//   bcrypt.genSalt(10, (err, salt) => {
//     bcrypt.hash(pass, salt, async (err, hash) => {
//       let createUser = await userModel.create({
//         username,
//         email,
//         pass: hash,
//         age
//       })
//       let token = jwt.sign({ email }, 'ewfwegee');
//       res.cookie("token", token);
//       res.send(createUser);
//     })
//   })
// })
// app.get('/logout', (req, res) => {
//   res.cookie('token', '');
//   res.redirect('/')
// })
// app.get('/login', (req, res) => {
//   res.render('login');
// })
// app.post('/login', async (req, res) => {
//   let user = await userModel.findOne({ email: req.body.email });
//   if (!user) return res.send('somethign went wrong');
//   bcrypt.compare(req.body.pass, user.pass, function (err, result) {
//     if (result) {
//       let token = jwt.sign({email: user.email}, 'ewfwegee');
//       res.cookie("token", token);
//       res.send('you can login now')
//     }else{res.send('somethign went wrong')};
//   })
// });
// // bcrypt.compare('519786', '2b$10$jOSp4NUgI4BgUeWUDRMQj', function(err, result) {
// //    console.log(result)
// // });
// // })
// // app.get('/',(req,res)=>{
// //   res.cookie('name','tabish');
// //   res.send('done');
// // })
// // app.get('/read',(req,res)=>{
// //   console.log(req.cookies)
// //   res.send('read page');
// // })
// //  let token = jwt.sign({email: "tabishjameel62@gmail.com"}, 'secret');
// //  res.cookie('token', token);
// //  res.send('done')
// // app.get('/read',(req,res)=>{
// //   // console.log(req.cookies)
// //   let data = jwt.verify(req.cookies.token, 'secret');
// //   console.log(data);
// // })
// app.listen(3000);

// const express = require('express');
// const JWT = 'ewewewew'
// const app = express();
// const path = require('path');
// const userModel = require('./models/user');
// app.use(express.json());
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// app.set('view engine', 'ejs');
// const cookieParser = require('cookie-parser');
// app.use(cookieParser());
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcrypt');
// const { create } = require('domain');
// app.get('/', (req, res) => {
//   res.render('index');
// })
// app.post('/create', (req, res) => {
//   const { name, email, password } = req.body;
//   bcrypt.genSalt(10, (err, salt) => {
//     bcrypt.hash(password, salt, async (err, hash) => {
//       // Store hash in your password DB.
//       const createUser = await userModel.create({
//         name,
//         email,
//         password: hash
//       })
//       console.log(createUser)
//       let token = jwt.sign({ email }, JWT);
//       res.cookie('token', token)
//       res.render('usersProfile',{createUser});
//     });
//   });
// })
// app.get('/logout', (req, res) => {
//   res.cookie('token', '');
//   res.redirect('/');
// })
// app.get('/login', (req, res) => {
//   res.render('login');
// })
// app.post('/login', async (req, res) => {
//   const user = await userModel.findOne({ email: req.body.email});
//   if (!user) return res.send('somethign went wrong')
//   bcrypt.compare(req.body.password, user.password, function (err, result) {
//     if (result) {
//       let token = jwt.sign({ email: user.email }, JWT);
//       res.cookie('token', token);
//       res.send('you can login now')
//     }
//     else { res.send('somethign went wrong') };
//   })
// });
// app.listen(3000);



// const express = require('express');
// const app = express()
// const userModel = require('./models/user');
// const postModel = require('./models/post');
// const post = require('./models/post');
// const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })
// app.get('/create', async(req, res) => {
//   const craetemodel = await userModel.create({
//     username: 'tabish',
//     age: 18,
//     email: 'tabishjameel62@gmail.com'
//   })
//   res.send(craetemodel)
// })
// app.get('/post/create', async(req, res) => {
//   const createuser = await postModel.create({
//     postData: 'sare logmkese ho',
//     user: "6a77753e98f3a603b2b3676b",
//   })
//   const user = await userModel.findOne({_id: "6a77753e98f3a603b2b3676b" });
//   user.post.push(post._id);
//   await user.save()
//   res.send(createuser);

// })
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

// const express = require('express');
// const JWT = 'ewewewew'
// const app = express();
// const path = require('path');
// const userModel = require('./models/user');
// const postModel = require('./models/post');
// app.use(express.json());
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// app.set('view engine', 'ejs');
// const cookieParser = require('cookie-parser');
// app.use(cookieParser());
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcrypt');
// const user = require('./models/user');

// app.get('/', (req, res) => {
//   res.render('index');
// })
// app.post('/register', (req, res) => {
//   const { username, name, email, password, age } = req.body;

//   bcrypt.genSalt(10, function (err, salt) {
//     bcrypt.hash(password, salt, async (err, hash) => {
//       // Store hash in your password DB.
//       const createUser = await userModel.create({
//         username,
//         name,
//         password: hash,
//         email,
//         age,
//       })
//       res.render('usersProfile', { createUser });
//       console.log(createUser);
//       const token = jwt.sign({ email: email, userid: user._id }, JWT);
//       res.cookie('token', token);
//     });
//   });

// })
// app.get('/login', (req, res) => {
//   res.render('login')
// })
// app.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   const user = await userModel.findOne({ email });

//   if (!user) {
//     return res.status(500).send('Something went wrong');
//   }

//   bcrypt.compare(password, user.password, (err, result) => {
//     if (err) {
//       return res.status(500).send('Something went wrong');
//     }

//     if (result) {
//       return res.status(200).render('profile');
//     } else {
//       return res.redirect('/login');
//     }
//   });
// });
// app.get('/profile', isloggin, (req,res)=>{
//   res.render('profile')
// })
// function isloggin(req, res, next){
//   if(req.cookies.token === ''){
//     res.send('you must be login')
//   }else{
//     let data = jwt.verify(req.cookies.token, JWT);
//     req.user = data;
//   }
//   next()
// }
// app.get('/profile', (req, res) => {
//   res.render('profile');
// })
// app.get('/logout', (req, res) => {
//   res.cookie('token', '');
//   res.redirect('/');
// })
// app.listen(3000);


// const express = require('express');
// const app = express();
// const path = require('path');
// const jwt = require('jsonwebtoken');
// const userModel = require('./models/user');
// const postModel = require('./models/post')
// const JWT = '123erwvdghlkyrtadeg##########jfrge478945645';
// const bcrypt = require('bcrypt');
// const user = require('./models/user');
// const cookieParser = require('cookie-parser');
// app.use(cookieParser());
// app.use(express.json());
// app.use(express.static(path.join(__dirname, 'public')));
// app.use(express.urlencoded({ extended: true }));
// app.set('view engine', 'ejs');
// const fs = require('fs');

// app.get('/', (req, res) => {
//     res.render('signup')
// })
// app.get('/post/create', async (req, res) => {
//     const post = await postModel.create({
//         postData: 'hello sare log kese ho',
//         user: "6a8c1ae3bb1519f5ea666362"
//     })
//     let user = await userModel.findOne({ _id: "6a8c1ae3bb1519f5ea666362" });
//     user.post.push(post._id)
//     user.save();
//     res.send({ post, user })
// })
// app.post('/create', (req, res) => {
//     let { username, email, password } = req.body;
//     bcrypt.genSalt(10, function (err, salt) {
//         bcrypt.hash(password, salt, async (err, hash) => {
//             // Store hash in your password DB.
//             const createUser = await userModel.create({
//                 username,
//                 email,
//                 password: hash,
//             })
//             const token = jwt.sign({ email: email, userID: user._id }, JWT);
//             res.cookie('token', token);
//             res.render('profile', { user: createUser })
//         });
//     });

// })
// app.get('/login', (req, res) => {
//     res.render('login');
// })
// app.get('/logout', (req, res) => {
//     res.cookie('token', '');
//     res.redirect('/');
// })
// app.post('/login', async (req, res) => {
//     let { email, password } = req.body;
//     const verifyUser = await userModel.findOne({ email });
//     console.log(verifyUser)
//     if (!verifyUser) {
//         return res.status(500).send('something went wrong');
//     }
//     bcrypt.compare(password, verifyUser.password, function (err, result) {
//         // result == true
//         if (err) {
//             return res.status(500).send('something went wrong');
//         }
//         if (result) {
//             let token = jwt.sign({ email: email, userid: user._id }, JWT);
//             res.cookie('token', token);
//             res.redirect('/profile');
//         } else {
//             res.redirect('/login');
//         }
//     });
// })
// app.get('/profile', isLoggined, async (req, res) => {
//     const user = await userModel.findOne({ email: req.user.email });
//     console.log(user);
//     res.render('profile', { user: user })
// })



// app.post('/post', isLoggined, async (req, res) => {
//     const user = await userModel.findOne({ email: req.user.email });
//     let { content } = req.body;
//     const post = await postModel.create({
//         user: user._id,
//         content,
//     })
//     user.posts.push(post._id);
//     await user.save()
// })
// app.post("/create-note", (req, res) => {
//     fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.content, (err) => {
//         res.redirect('/profile');
//     })
// })
// app.get('/save', (req, res) => {
//     fs.readdir('./files', (err, files) => {
//         console.log(files)
//         if (err) {
//             return res.status(500).send("Internal Server Error");
//         } else {
//             res.render('profile', { files: files });
//         }
//     });
// });
// app.post('/save-note', (req, res) => {
//     // Save your note logic here
//     res.redirect('/profile');
// });

// app.get('/delete-file/:id', (req, res) => {
//     const filepath = `./files/${req.params.id}`;
//     fs.unlink(filepath, (err) => {
//         if (err) {
//             console.log('errr', err);
//         } else {
//             res.redirect('/profile')
//         }
//     })
// })
// app.get('/files/:id', (req, res) => {
//     const filepath = `./files/${req.params.id}`;
//     fs.readFile(filepath, 'utf-8', (err, data) => {
//         if (err) {
//             console.log('errtr', err)
//         } else {
//             res.render('filecontent', { data });
//         }
//     })
// })

// function isLoggined(req, res, next) {
//     if (req.cookies.token === '') {
//         res.redirect('/login');
//     } else {
//         const data = jwt.verify(req.cookies.token, JWT);
//         req.user = data;
//         next();
//     }

// }
// app.listen(3001, () => {
//     console.log("Server running on port 3001");
// });







const express = require('express');
const app = express();
const path = require('path');
const jwt = require('jsonwebtoken');
const userModel = require('./models/user');
const postModel = require('./models/post')
const JWT = '123erwvdghlkyrtadeg##########jfrge478945645';
const bcrypt = require('bcrypt');
const user = require('./models/user');
const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
const fs = require('fs');

app.get('/', (req, res) => {
    fs.readdir('./files', (err, files) => {
        return res.render('form', { files });
    });
})
app.post('/create', (req, res) => {
    fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`, req.body.content, (err) => {
        res.redirect('/');
    })
})
app.get('/file',(req, res)=>{
    fs.readFile(`./files/${req.body.content}`,'utf-8',(err, data)=>{
        res.render('form')
    })
})
app.listen(3000)














