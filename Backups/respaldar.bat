@echo off
:: Crea una carpeta con la fecha de hoy (Año-Mes-Día)
mkdir %date:~-4,4%-%date:~-7,2%-%date:~-10,2%
cd %date:~-4,4%-%date:~-7,2%-%date:~-10,2%

:: Ejecuta el respaldo de tu base de datos local
mongodump --uri="mongodb://localhost:27017/" --db=sistema_biblioteca

echo.
echo ====================================================
echo  ¡Respaldo guardado con exito en la carpeta de hoy!
echo ====================================================
pause