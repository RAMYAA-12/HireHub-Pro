const express=require("express");

const router=express.Router();

const auth=require("../middleware/authMiddleware");

const role=require("../middleware/roleMiddleware");

const{

dashboard,

users,

deleteUser,

jobs,

deleteJob,

applications

}=require("../controllers/adminController");

router.get(

"/dashboard",

auth,

role("admin"),

dashboard

);

router.get(

"/users",

auth,

role("admin"),

users

);

router.delete(

"/users/:id",

auth,

role("admin"),

deleteUser

);

router.get(

"/jobs",

auth,

role("admin"),

jobs

);

router.delete(

"/jobs/:id",

auth,

role("admin"),

deleteJob

);

router.get(

"/applications",

auth,

role("admin"),

applications

);

module.exports=router;