const express = require('express');
const app = express();
const { UserModel } = require('./models/user');
const {PostModel} = require('./models/post');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require('path');
const upload = require("./config/multerconfig")


app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());


app.get('/', (req, res) => {
   res.render("index.ejs")
});

app.get('/profile/upload', (req, res) => {
    res.render("profileupload")

});

app.post('/upload',isLoggedIn, upload.single("image") , async(req, res) => {
   let user = await UserModel.findOne({email:req.user.email});
   user.profilepic = req.file.filename;
    await user.save();
    res.redirect('/profile');

});

app.get('/login', (req, res) => {
   res.render("login.ejs")
});

app.get('/profile', isLoggedIn, async(req, res) => {
//    res.send("welcome to your profile " + req.user.email);
    let user = await UserModel.findOne({email:req.user.email}).populate("posts");

res.render("profile",{user});

});

app.get('/like/:id', isLoggedIn, async(req, res) => {
    let post = await PostModel.findOne({_id:req.params.id}).populate("user");

    if(post.likes.indexOf(req.user.userid) === -1){
        post.likes.push(req.user.userid);

    }
    else{
        post.likes.splice(post.likes.indexOf(req.user.userid),1);
    }


    await post.save();
    res.redirect('/profile');

});

app.get('/edit/:id', isLoggedIn, async(req, res) => {
    let post = await PostModel.findOne({_id:req.params.id}).populate("user");

   res.render('edit',{post})

});
app.post('/update/:id', isLoggedIn, async(req, res) => {
    let post = await PostModel.findOneAndUpdate({_id:req.params.id}, {content: req.body.content});

   res.redirect('/profile');

});

app.post('/post', isLoggedIn, async(req, res) => {
    let user = await UserModel.findOne({email: req.user.email});
    let {content} = req.body;

    let post = await PostModel.create({
        user: user._id,
        content
    });
    user.posts.push(post._id);

    await user.save();
    res.redirect('/profile');
});


app.post('/register', async (req, res) => {
    const { username, password, name, age, email } = req.body;

   let user = await UserModel.findOne({email});
   if(user) return res.status(400).send("User already exists");

   //hash password
   bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(password,salt, async (err, hash) => {
       let user =  await UserModel.create({
            username,
            name,
            age,
            email,
            password: hash,
           
        });
        let token = jwt.sign({email:email , userid:user._id},"shhhhh");
        res.cookie("token",token);
        res.redirect("/login");
    })
   })

});


app.post('/login', async (req, res) => {
    const { email, password } = req.body;

   let user = await UserModel.findOne({email});
   if(!user) return res.status(400).send("Something went wrong!!");

    bcrypt.compare(password,user.password, function(err, result) {
        if(result) {
             let token = jwt.sign({email:email , userid:user._id},"shhhhh");
            res.cookie("token",token);
            res.status(200).redirect("/profile");
        }
        else res.redirect("/login");
    })

});

app.get('/logout', (req, res) => {

    res.cookie("token" ,"");
    res.redirect("/login")
})






//middleware for protected routes
function isLoggedIn(req,res,next) {
    if(req.cookies.token === "") return res.redirect("/login");
    else{
        let data = jwt.verify(req.cookies.token,"shhhhh");
        req.user = data;
    }
    next();
}


app.listen(3000,()=>{
    console.log('Server is running on port 3000');
})