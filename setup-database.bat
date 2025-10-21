@echo off
echo Setting up MySQL database for Wholesome Todo App...
echo.

REM Check if MySQL is installed
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: MySQL is not installed or not in PATH
    echo Please install MySQL from https://dev.mysql.com/downloads/mysql/
    pause
    exit /b 1
)

echo MySQL found! Starting database setup...
echo.

REM Create database and import schema
echo Creating database and importing schema...
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS todo_app;"
if %errorlevel% neq 0 (
    echo ERROR: Failed to create database. Please check your MySQL credentials.
    pause
    exit /b 1
)

mysql -u root -p todo_app < database.sql
if %errorlevel% neq 0 (
    echo ERROR: Failed to import database schema.
    pause
    exit /b 1
)

echo.
echo Database setup completed successfully!
echo.
echo Next steps:
echo 1. Update the password in server.js (line 19)
echo 2. Run: npm start
echo 3. Open http://localhost:3000 in your browser
echo.
pause
