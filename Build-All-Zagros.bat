@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul

rem ============================================================
rem  Zagros CRM - Build All (Backend + Admin + User)
rem  Saves separate logs, combined log, and summary.
rem ============================================================

set "ROOT=D:\ZagrosRayan Projects\WoocaPlus Development Projects\Zagros-CRM"

if not "%~1"=="" (
    set "ROOT=%~1"
)

for /f %%i in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%i"

set "LOGROOT=%ROOT%\build-logs\%STAMP%"
set "SUMMARY=%LOGROOT%\summary.txt"
set "COMBINED=%LOGROOT%\combined.log"

if not exist "%LOGROOT%" mkdir "%LOGROOT%"

echo ================================================================
echo Zagros CRM - Build All
echo Root: %ROOT%
echo Logs: %LOGROOT%
echo ================================================================
echo.

> "%COMBINED%" echo Zagros CRM - Combined Build Log
>> "%COMBINED%" echo Generated: %date% %time%
>> "%COMBINED%" echo Root: %ROOT%
>> "%COMBINED%" echo.

call :BUILD "BACKEND" "%ROOT%\crm-backend" "01-backend.log" BACKEND_CODE
call :BUILD "ADMIN"   "%ROOT%\crm-admin-panel" "02-admin.log" ADMIN_CODE
call :BUILD "USER"    "%ROOT%\crm-user-panel" "03-user.log" USER_CODE

> "%SUMMARY%" echo Radasoft / Zagros CRM - Build Summary
>> "%SUMMARY%" echo Generated: %date% %time%
>> "%SUMMARY%" echo Root: %ROOT%
>> "%SUMMARY%" echo.
>> "%SUMMARY%" echo BACKEND  ExitCode=!BACKEND_CODE!
>> "%SUMMARY%" echo   Log: %LOGROOT%\01-backend.log
>> "%SUMMARY%" echo.
>> "%SUMMARY%" echo ADMIN    ExitCode=!ADMIN_CODE!
>> "%SUMMARY%" echo   Log: %LOGROOT%\02-admin.log
>> "%SUMMARY%" echo.
>> "%SUMMARY%" echo USER     ExitCode=!USER_CODE!
>> "%SUMMARY%" echo   Log: %LOGROOT%\03-user.log
>> "%SUMMARY%" echo.
>> "%SUMMARY%" echo Combined log:
>> "%SUMMARY%" echo   %COMBINED%

echo.
echo ==================== BUILD SUMMARY ====================
type "%SUMMARY%"
echo =======================================================
echo.

set "FAILED=0"
if not "!BACKEND_CODE!"=="0" set "FAILED=1"
if not "!ADMIN_CODE!"=="0" set "FAILED=1"
if not "!USER_CODE!"=="0" set "FAILED=1"

if "!FAILED!"=="1" (
    echo One or more builds FAILED.
    echo Send me:
    echo   %SUMMARY%
    echo and the failed component log file(s).
    echo.
    echo Logs folder:
    echo   %LOGROOT%
    echo.
    pause
    exit /b 1
)

echo All 3 builds completed successfully.
echo Logs folder:
echo   %LOGROOT%
echo.
pause
exit /b 0


:BUILD
set "NAME=%~1"
set "DIR=%~2"
set "LOGNAME=%~3"
set "OUTVAR=%~4"
set "LOGFILE=%LOGROOT%\%LOGNAME%"

echo --------------------------------------------------------
echo [%NAME%] BUILD
echo Path: %DIR%
echo Log : %LOGFILE%
echo --------------------------------------------------------

>> "%COMBINED%" echo.
>> "%COMBINED%" echo ================================================================
>> "%COMBINED%" echo %NAME% BUILD
>> "%COMBINED%" echo ================================================================

if not exist "%DIR%" (
    > "%LOGFILE%" echo [%NAME%] ERROR: path not found: %DIR%
    type "%LOGFILE%" >> "%COMBINED%"
    echo [%NAME%] PATH NOT FOUND
    set "%OUTVAR%=999"
    echo.
    goto :eof
)

pushd "%DIR%"

> "%LOGFILE%" echo [%NAME%] started: %date% %time%
>> "%LOGFILE%" echo Path: %DIR%
>> "%LOGFILE%" echo.
>> "%LOGFILE%" call npm.cmd run build
set "CODE=!ERRORLEVEL!"

>> "%LOGFILE%" echo.
>> "%LOGFILE%" echo [%NAME%] finished: %date% %time%
>> "%LOGFILE%" echo ExitCode=!CODE!

type "%LOGFILE%" >> "%COMBINED%"

popd

if "!CODE!"=="0" (
    echo [%NAME%] SUCCESS
) else (
    echo [%NAME%] FAILED - ExitCode=!CODE!
)

set "%OUTVAR%=!CODE!"
echo.
goto :eof
