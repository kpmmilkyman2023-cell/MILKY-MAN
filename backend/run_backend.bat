@echo off
echo ===================================================
echo Starting Milky Man Django Backend
echo ===================================================
echo.

:: Activate virtual environment
call .\venv\Scripts\activate

:: Ask user if they want to run migrations and seed data
set /p run_db="Do you want to run database migrations and seed default data? (y/n): "
if /i "%run_db%"=="y" (
    echo.
    echo Running migrations...
    python manage.py migrate
    echo.
    echo Seeding default categories, products, companies, and CMS data...
    python manage.py seed_data
)

echo.
echo Starting development server...
python manage.py runserver 0.0.0.0:8000
pause
