# Wholesome Todo App 🌟

A beautiful and wholesome to-do list application built with HTML5, Tailwind CSS, JavaScript, Node.js, Express, and MySQL. Perfect for organizing your tasks with categories, labels, and images!

## Features ✨

- **Beautiful UI**: Clean, modern interface with Tailwind CSS
- **Rich Todo Management**: Add titles, descriptions, and images to your todos
- **Categories**: Organize todos into different categories (Personal, Work, Health, etc.)
- **Labels**: Tag todos with colorful labels (Urgent, Important, Easy, etc.)
- **Image Support**: Upload images to make your todos more visual
- **Filtering**: Filter todos by category or label
- **Statistics**: View total, completed, and pending todo counts
- **Responsive Design**: Works perfectly on desktop and mobile devices

## Tech Stack 🛠️

- **Frontend**: HTML5, Tailwind CSS, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **File Upload**: Multer for handling image uploads

## Prerequisites 📋

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation & Setup 🚀

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd wholesome-todo-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup
1. Open MySQL and create the database:
```sql
mysql -u root -p
```

2. Run the database schema:
```bash
mysql -u root -p < database.sql
```

3. Update the database connection in `server.js` if needed:
```javascript
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password', // Update this
  database: 'todo_app'
});
```

### 4. Create Upload Directory
```bash
mkdir public/uploads
```

### 5. Start the Application
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

### 6. Open in Browser
Navigate to `http://localhost:3000`

## Project Structure 📁

```
wholesome-todo-app/
├── public/
│   ├── index.html          # Main HTML file
│   ├── script.js           # Frontend JavaScript
│   └── uploads/            # Image upload directory
├── server.js               # Express server
├── database.sql            # Database schema
├── package.json            # Dependencies
└── README.md              # This file
```

## API Endpoints 🔌

### Todos
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category

### Labels
- `GET /api/labels` - Get all labels
- `POST /api/labels` - Create new label

## Usage Guide 📖

### Adding a Todo
1. Click the "Add Todo" button
2. Fill in the title (required)
3. Add a description (optional)
4. Select a category or create a new one
5. Choose labels or create new ones
6. Upload an image (optional)
7. Click "Save Todo"

### Managing Categories
- Use existing categories or create new ones
- Categories have colors for visual organization
- Default categories: Personal, Work, Health, Learning, Shopping

### Managing Labels
- Add labels to categorize and prioritize todos
- Labels have colors for easy identification
- Default labels: Urgent, Important, Easy, Fun, Creative

### Filtering Todos
- Use the filter dropdowns to view todos by category or label
- Click "Clear Filters" to show all todos

## Customization 🎨

### Adding New Categories
Categories are stored in the `categories` table. You can add more by:
1. Using the "Add New Category" option in the UI
2. Directly inserting into the database

### Adding New Labels
Labels are stored in the `labels` table. You can add more by:
1. Using the "Add New Label" option in the UI
2. Directly inserting into the database

### Styling
The app uses Tailwind CSS classes. You can customize the appearance by modifying the classes in `index.html` and `script.js`.

## Troubleshooting 🔧

### Database Connection Issues
- Ensure MySQL is running
- Check your database credentials in `server.js`
- Verify the database `todo_app` exists

### Image Upload Issues
- Ensure the `public/uploads` directory exists
- Check file permissions on the uploads directory
- Verify image file formats are supported

### Port Issues
- Change the PORT variable in `server.js` if port 3000 is in use
- Update the frontend fetch URLs if using a different port

## Contributing 🤝

This project was built as a learning exercise for a CSE sophomore. Feel free to:
- Add new features
- Improve the UI/UX
- Optimize the code
- Add tests
- Fix bugs

## License 📄

MIT License - feel free to use this project for learning and personal use!

## Acknowledgments 🙏

- Built with love for learning web development
- Inspired by modern todo applications
- Uses Font Awesome icons and Tailwind CSS for styling

---

Happy organizing! 🌟
