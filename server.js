const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MySQL Database Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'prasanna',
  password: '0462', // Replace with your actual MySQL password
  database: 'todo_app'
});

// Connect to database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Create uploads directory if it doesn't exist
const fs = require('fs');
if (!fs.existsSync('public/uploads')) {
  fs.mkdirSync('public/uploads', { recursive: true });
}

// Routes

// Get all todos
app.get('/api/todos', (req, res) => {
  const query = `
    SELECT t.*, c.name as category_name
    FROM todos t
    LEFT JOIN categories c ON t.category_id = c.id
    ORDER BY t.created_at DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching todos:', err);
      return res.status(500).json({ error: 'Failed to fetch todos' });
    }
    
    res.json(results);
  });
});

// Get all categories
app.get('/api/categories', (req, res) => {
  const query = 'SELECT * FROM categories ORDER BY name';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching categories:', err);
      return res.status(500).json({ error: 'Failed to fetch categories' });
    }
    res.json(results);
  });
});


// Create new todo
app.post('/api/todos', upload.single('image'), (req, res) => {
  const { title, description, category_id } = req.body;
  const image_path = req.file ? `/uploads/${req.file.filename}` : null;
  
  const query = 'INSERT INTO todos (title, description, category_id, image_path) VALUES (?, ?, ?, ?)';
  
  db.query(query, [title, description, category_id, image_path], (err, result) => {
    if (err) {
      console.error('Error creating todo:', err);
      return res.status(500).json({ error: 'Failed to create todo' });
    }
    
    res.json({ id: result.insertId, message: 'Todo created successfully' });
  });
});

// Update todo
app.put('/api/todos/:id', upload.single('image'), (req, res) => {
  const { id } = req.params;
  const { title, description, category_id } = req.body;
  const image_path = req.file ? `/uploads/${req.file.filename}` : null;
  
  let query = 'UPDATE todos SET title = ?, description = ?, category_id = ?';
  let params = [title, description, category_id];
  
  if (image_path) {
    query += ', image_path = ?';
    params.push(image_path);
  }
  
  query += ' WHERE id = ?';
  params.push(id);
  
  db.query(query, params, (err, result) => {
    if (err) {
      console.error('Error updating todo:', err);
      return res.status(500).json({ error: 'Failed to update todo' });
    }
    
    res.json({ message: 'Todo updated successfully' });
  });
});

// Delete todo
app.delete('/api/todos/:id', (req, res) => {
  const { id } = req.params;
  
  const query = 'DELETE FROM todos WHERE id = ?';
  
  db.query(query, [id], (err, result) => {
    if (err) {
      console.error('Error deleting todo:', err);
      return res.status(500).json({ error: 'Failed to delete todo' });
    }
    
    res.json({ message: 'Todo deleted successfully' });
  });
});

// Create new category
app.post('/api/categories', (req, res) => {
  const { name, color } = req.body;
  
  const query = 'INSERT INTO categories (name, color) VALUES (?, ?)';
  
  db.query(query, [name, color], (err, result) => {
    if (err) {
      console.error('Error creating category:', err);
      return res.status(500).json({ error: 'Failed to create category' });
    }
    
    res.json({ id: result.insertId, message: 'Category created successfully' });
  });
});


// Serve the main HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
