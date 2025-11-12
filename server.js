// ===== LIBRARIES NEEDED =====
const express = require('express');
const app = express();
const mysql = require('mysql2');
const mongoose = require('mongoose');

// ===== SQL CONNECTION =====
// Fill in your MySQL credentials here
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',            git add .

  password: 'caowodeshabichunguslife2', 
  database: 'company_DB'     
});

// ===== MySQL Connection Verification =====
function verifyMySQLConnection() {
  connection.connect(function (err) {
    if (err) {
      console.error('❌ Error connecting to MySQL: ' + err.stack);
      return;
    }
    console.log('✅ MySQL connected as ID ' + connection.threadId);
  });
}

// ===== MONGOOSE CONNECTION =====
// This connects to your local MongoDB (running on port 27017)
mongoose.connect('mongodb://localhost:27017/companyDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// ===== MONGOOSE SCHEMA & MODEL =====
const ProjectSchema = new mongoose.Schema({
  name: String,
  budget: Number
});

const ProjectModel = mongoose.model('projects', ProjectSchema);

// ===== MongoDB Connection Verification =====
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB connected successfully');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB connection error:', err);
});

// ===== ENDPOINTS =====

// Get all projects from MongoDB
app.get('/projects', async (req, res) => {
  try {
    const projects = await ProjectModel.find({});
    res.json(projects);
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
  }
});

// Get all employees from MySQL
app.get('/employees', function (req, res) {
  connection.query('SELECT * FROM employees', function (error, results, fields) {
    if (error) throw error;
    res.json(results);
  });
});

// ===== RUN SERVER =====
app.listen(3000, function () {
  console.log('🚀 Server is running on port 3000!');
  verifyMySQLConnection();
});

