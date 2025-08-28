const express = require('express'); 
const userRouter = express.Router();

//const { PrismaClient } = require("@prisma/client");
const { PrismaClient } = require('.././generated/prisma/client');
const prisma = new PrismaClient();


userRouter.get('/user', (req, res) => {
  res.send('Hello World user!')
});

userRouter.post('/userLogin1', (req, res) => {
  const userLoginBody = req.body;
  console.log('Received data:', userLoginBody);

  res.send({
    message: 'Login sucessfull',
  });
});

userRouter.post('/userLogin', async (req, res) => {
 
    try{
       const userLoginBody = req.body;
       
       console.log('Received data:', userLoginBody.userName);
      const userData = await prisma.user.findMany({
      where: {
        PhoneNumber: userLoginBody.userName,
      },
    });
    console.log('userData',userData);
    
    if(userData.length > 0){
        const userObj =  JSON.parse(JSON.stringify(userData));
        const userPwd = userObj[0].Password;
        console.log('userLoginBody.Password',userLoginBody.Password);
         console.log('parsinguserData',userPwd);
        if (userPwd != 'undefined' && userPwd == userLoginBody.Password){
           res.send("Login Successfull");
           res.status(200);
        } else {
          res.send("Login Failed");
          res.status(400);
        }
         
    } else {
        res.status(400);
        res.send("Login Failed");
    }
   
    } catch(error){
        console.error("Error in getting id  user: "+error);
        res.status(400);
    }
})

userRouter.get('/userDetails/:id', async (req, res) => {
    try{
        const { id } = req.params
        const result = await prisma.userDetails.findFirst({
            where: { Id: id },
        })
        //res.status(200);
        //res.json(result);
    } catch(error){
        console.error("Error in getting id  UserFormDetail: "+error);
        res.status(400);
    }
})

async function getUserIdDetail(req,res,userId){

  var url = 'http://localhost:3003/userdetails/'+userId;
    console.log("********url"+url);
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-type': 'application/json',
        }
    })
    const jsonVal = await response.json();
    var result= JSON.stringify(jsonVal);
    console.log("result :"+result); 
    res.status(200);
    res.send(jsonVal);
}



userRouter.post('/signUpUser', async (req, res) => {
     let nextUserId = await createUserId();
    console.log("********nextUserId", nextUserId);
    const user = await createUser(req, res,nextUserId);
    if (user == 'success') {
        const userDetails = await createUserDetails(req, res,nextUserId);
        res.status(200);
       res.send("User Creation Successful");
    }else {
       res.status(400);
       res.send("User Creation Failed");
    }
})


async function createUserId(){
  // Direct database access in a server component.
  const userData = await prisma.user.findMany({
    orderBy: {
      createdAt: 'desc', // Assuming a 'createdAt' field for latest data
    },
    take: 1, // Get the 10 most recent users
  });
  const userObj =  JSON.parse(JSON.stringify(userData));
  console.log('parsinguserData',userObj[0].Id); 
  let nextUserId = parseInt(userObj[0].Id)+1;
  console.log('nextUserId',nextUserId); 
 return nextUserId.toString();
}

async function createUser(req,res,nextUserId){
 try{
       
     const createUser = await prisma.user.create({
            data: {
                Id:nextUserId ,
                PhoneNumber:req.body.PhoneNumber,
                EMail:req.body.EMail,
                Password:req.body.Password
              },
        })
   return "success";
  } catch(error){
     console.error("Error in creating  createUser: "+error);
     return "fail";
   }

}

async function createUserDetails(req,res,nextUserId){
  try{  
     const result = await prisma.userDetails.create({
            data: {
                Id: nextUserId,
                PhoneNumber:req.body.PhoneNumber,
                EMail:req.body.EMail,
                FirstName:req.body.FirstName,
                LastName: req.body.LastName,
                State:req.body.State,
                City:req.body.City,
                PinCode:req.body.PinCode,
                Address:req.body.Address,
                Role:req.body.Role
              },
        })
  return "success";
  } catch(error){
     console.error("Error in creating  createUser: "+error);
     return "fail";
   }   

}

module.exports = userRouter