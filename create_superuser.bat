@echo off
echo Django Superuser Creation
echo ==========================
echo.
echo This script will create a Django superuser account.
echo You'll be prompted for username, email, and password.
echo.
pause

call venv\Scripts\activate
python manage.py createsuperuser

echo.
echo Superuser created successfully!
echo You can now login to Django admin at: http://127.0.0.1:8000/admin/
echo.
pause
