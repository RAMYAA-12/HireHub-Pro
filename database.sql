CREATE DATABASE hirehub;

USE hirehub;

CREATE TABLE users (

id INT PRIMARY KEY AUTO_INCREMENT,

name VARCHAR(100),

email VARCHAR(100) UNIQUE,

password VARCHAR(255),

role ENUM('candidate','recruiter','admin'),

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE jobs(

id INT PRIMARY KEY AUTO_INCREMENT,

title VARCHAR(100),

company VARCHAR(100),

location VARCHAR(100),

salary VARCHAR(100),

description TEXT,

skills TEXT,

posted_by INT,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

FOREIGN KEY(posted_by) REFERENCES users(id)

);

CREATE TABLE applications(

id INT PRIMARY KEY AUTO_INCREMENT,

job_id INT,

candidate_id INT,

resume VARCHAR(255),

status ENUM('Applied','Reviewed','Rejected','Selected') DEFAULT 'Applied',

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

FOREIGN KEY(job_id) REFERENCES jobs(id),

FOREIGN KEY(candidate_id) REFERENCES users(id)

);