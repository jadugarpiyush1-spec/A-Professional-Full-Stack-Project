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



