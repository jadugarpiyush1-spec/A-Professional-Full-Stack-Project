npm init 

setting up our professional full stack project

# A-Professional-Full-Stack-Project


// we cannot push empty folders into the git 
// thus we use .gitkeep inside 
// create .gitkeep file inside tht empty folder you need to push into the git 

// .gitignore is used 
// to avoid such files we dont need to push on the git hub itself 

// use git ignore generator available on the internet to do create that file for Node 

// git restrict .env file from pushing it into the git hub 
// we use .env.sample to avoid that issue 

// since .env is restricted to be pushed on git bu .gitignore 


// inside package.json 
// type = "module"


since we know after certain changes into the backend project we sae before 
// to reflect that changes into our actual project
 wee need to start and stop our server to reflect that changes 
 // to avoid that issue 

 we use nodemon 
 // ye apki file jaise hi save hoti hai ye server ko restart karta hai

 install its dev depenedies becoz iska main project par koi asar na ho

 // after installing nodemon change the scripts in package.json 
 // to run the nodemon for index.js inside src

 // git empty folders ka track nahi rakhta hai

 // Prettier package is used to maintain the code consistency in our project

 // npm i -D prettier

// since it is a dev dependency  

// after that we need to create a .prettierrc file into our src folder itself 

// ths file is used to maintain same format of writing the code in all the files in our project
// there is another filer called 
.prettierignore keep   track of mtlb kon konsi files mai isko implement nahi karna hai 

// now its time to 
// connect the database for our project basically 

// connection of database using mongodb

// steps

// creates a new project
// data base acess username and password
// network acess 0.0.0.0/0 allows acess for all ips 



// configure .env file with port and mongodb url 

// database connection can be done two ways 

since we are executing only index.js file via nodemon only 

// sara ka sara ka code hi hum index.js mai rakh denge 
// aur jaise hi vo load ho jo function mai 
// maine database connection ka code likha hai 
// vo turant hi execute karalu 
// usi index file mai

// dusra tareeka ye hai ki

// kisi dusre db folder mai hum data bse conenction 
// ka code likhenge 
// aur usko index.js mai import karayenge 

// at end index.js hi execute hone wali hai 
// but second approach thodi modular approach hai 

// we will use the second approach 

// app hogi express ki through
// data base ka connection hoga mongoose ke thorugh

// hume teen package to lagenge hi lagenge 
// dotenv kruki sara port or mongodb url ko .env se hi to lana hai nna

// mongoose for data base connection 
// express for communication betweeen computer and server


// after installing mongoose mongodb dotenv 
// import mongoose in index.js 
// kyuki mongoose hi hai jo data base se connect karta hai 

// database dusre continent mai rahta hai

// jab bhi data base se baat karni hoti hai
// time lagta hai bilkul 
// use async await to resolve it 

// to handle the errors 
// wrap the code inside 
// try catch block

// after connecting database 

// we head upto the 
custom api responses and error handling 

// install cookie-parser and cors packages 

// we use app.use jab bhi middleware ko use karte hai tab 


users and videos model using hooks and jwt

// next topic is user and video data modelling using mongoose 

// this is we have to do now 

// after basic data modelling of user.model.js and video.model.js 

install npm package of mongoose aggregate v2 
then install bcrypt

also jsonwebtoken

npm i bcrypt jsonwebtoken 

// after that next video 
// how to upload  file in backend 


// open cloudinary website firstly

// install cloudinary 
// install multer npm package

npm i cloudinary

npm i multer

multer ke through hi file upload hoti hai

hum us file ko lenge user se aur apne local server pe temperory us file ko rakh denge 

uske baad cloudinary ka use karte huye vo local server se file lege aur cloudinary pe dal denge 

// cloudinary.js mai aate vakt vo file local server pe already aa chuki hai 

// by usingg we can only save the file onto the local server temperorily


// now onwards , we are focusing upon writing  controllers itself 
// for writing controllers we all need is loic building 
// sollving smaller problems in order to solve a major problem 

// to pehle hum app mai route ko import karene via express
// to pehle hum 
// ye karte the ki
// .get ke through udhar hi controller likhte the 
// aur jab vo url hit hoga tab is ko execute karenge hum log 

// hum .use karenge kyuki we have written controllers in other folder called controller 
// aur usko hume middle ware ke through execute karana hai isiliye .use

// access token aur refresh token ka kaam bas itna hota 
// hai ki user ko baar baar apna username aur password na dalna pade

// acess token short lived hota hai
//  aur refresh token long lived hota hai

// access token ki lifetime khhtm hone ke baad 
usko refresh karna jaruri hai 

// lekin we have a refresh token saved in our database 
// if at any time its lifetime is over , 
// we will get 401 error 

// to hum log ek endpoint ko hit karenge 
// jisse ye hoga ki
hum ek request jisme hum humare refresh token ko pass krenge 
// uske baad vo backend db se match hoga 
// if it is matched then we will refresh our expired acess token 














