# MySQL Database Setup Guide for Wholesome Todo App 🗄️

## Quick Setup (Automated)

1. **Run the setup script:**
   ```bash
   setup-database.bat
   ```
   This will automatically create the database and import the schema.

2. **Update your MySQL password in `server.js`** (line 19):
   ```javascript
   password: 'your_actual_mysql_password', // Replace with your MySQL password
   ```

3. **Start the application:**
   ```bash
   npm start
   ```

4. **Open your browser:** `http://localhost:3000`

---

## Manual Setup (Step-by-Step)

### Prerequisites ✅
- ✅ Node.js (v14+) - Installed
- ✅ npm - Installed  
- ✅ All dependencies - Installed (express, mysql2, cors, multer, nodemon)

### Step 1: Install MySQL Server

**Option A: Official Installer**
1. Download from [MySQL Downloads](https://dev.mysql.com/downloads/mysql/)
2. Run installer and select "MySQL Server"
3. Set root password during installation
4. Complete installation

**Option B: Using Chocolatey**
```powershell
choco install mysql
```

### Step 2: Start MySQL Service

```powershell
# Start MySQL service
net start mysql

# Verify it's running
mysql --version
```

### Step 3: Create Database

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE IF NOT EXISTS todo_app;

# Verify creation
SHOW DATABASES;

# Exit MySQL
EXIT;
```

### Step 4: Import Schema

```bash
# From your project directory
mysql -u root -p todo_app < database.sql
```

### Step 5: Configure Application

Update `server.js` line 19 with your MySQL password:
```javascript
password: 'your_mysql_password',
```

### Step 6: Create Upload Directory

```bash
mkdir public\uploads
```

### Step 7: Start Application

```bash
npm start
```

---

## Database Schema Overview

Your database includes these tables:

- **`categories`** - Todo categories (Personal, Work, Health, etc.)
- **`labels`** - Todo labels (Urgent, Important, Easy, etc.)  
- **`todos`** - Main todo items
- **`todo_labels`** - Many-to-many relationship between todos and labels

Default data is automatically inserted:
- 5 categories with colors
- 5 labels with colors

---

## Troubleshooting 🔧

### Common Issues

**1. "Error connecting to MySQL"**
- Ensure MySQL service is running: `net start mysql`
- Check password in `server.js`
- Verify database `todo_app` exists

**2. "Access denied for user 'root'"**
- Check MySQL password
- Try resetting password: `mysqladmin -u root password 'newpassword'`

**3. "Database 'todo_app' doesn't exist"**
- Run: `mysql -u root -p -e "CREATE DATABASE todo_app;"`
- Then: `mysql -u root -p todo_app < database.sql`

**4. "Port 3000 already in use"**
- Change PORT in `server.js` or kill process using port 3000

### Verification Commands

```bash
# Check MySQL status
mysql --version

# Test database connection
mysql -u root -p -e "USE todo_app; SHOW TABLES;"

# Check if uploads directory exists
dir public\uploads
```

---

## Next Steps 🚀

1. ✅ Database setup complete
2. ✅ Dependencies installed
3. ✅ Upload directory created
4. 🔄 Update MySQL password in `server.js`
5. 🔄 Run `npm start`
6. 🔄 Open `http://localhost:3000`

---

## Development Commands

```bash
# Start application
npm start

# Start with auto-restart (development)
npm run dev

# Check dependencies
npm list
```

Your wholesome todo app is ready to go! 🌟
