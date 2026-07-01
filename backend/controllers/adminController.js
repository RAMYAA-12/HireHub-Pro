const Admin=require("../models/adminModel");
const Dashboard=require("../models/dashboardModel");

// Dashboard

exports.dashboard=async(req,res)=>{

try{

const data=await Dashboard.dashboard();

res.json(data);

}
catch(err){

res.status(500).json({
message:err.message
});

}

};

// Users

exports.users=async(req,res)=>{

const users=await Admin.getAllUsers();

res.json(users);

};

exports.deleteUser=async(req,res)=>{

await Admin.deleteUser(req.params.id);

res.json({

message:"User Deleted"

});

};

// Jobs

exports.jobs=async(req,res)=>{

const jobs=await Admin.getAllJobs();

res.json(jobs);

};

exports.deleteJob=async(req,res)=>{

await Admin.deleteJob(req.params.id);

res.json({

message:"Job Deleted"

});

};

// Applications

exports.applications=async(req,res)=>{

const apps=await Admin.getApplications();

res.json(apps);

};