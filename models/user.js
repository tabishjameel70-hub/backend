// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');
// const usersSchema = mongoose.Schema({
//  name: String,
//  email: String,
//  password: String
// })
// module.exports = mongoose.model('user', usersSchema);


// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');
// const userSchema = mongoose.Schema({
// name: String,
// email: String,
// password: String
// })
// module.exports = mongoose.model('user', userSchema);




// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');
// const userSchema = mongoose.Schema({
//     username: String,
//     email: String,
//     age: Number,
//     post: [
//         {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: 'post'
//         }
//     ]
// })
// module.exports = mongoose.model('user', userSchema);











// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/userapp')
// const userScehma = mongoose.Schema({
//     username: String,
//     name: String,
//     email: String,
//     password: String,
//     age: Number,
//     post: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: 'post',
//     }
// })

// module.exports = mongoose.model('user', userScehma);











const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/userapp');
const userSchema = mongoose.Schema({
  username: {
    type: String
  },
  email: String,
  password: String,
  post: [
    { type: mongoose.Schema.Types.ObjectId,
      ref: 'post'
     }
  ]
});
module.exports = mongoose.model('user', userSchema);



































