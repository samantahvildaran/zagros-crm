@echo off
setlocal EnableExtensions
title FoundryCRM Structure Exporter
cd /d "%~dp0"

set "OUTPUT=%CD%\PROJECT_STRUCTURE.txt"
set "TMPPS1=%TEMP%\foundrycrm_structure_%RANDOM%%RANDOM%.ps1"

cls
echo ============================================================
echo   FoundryCRM - Project Structure Exporter
echo ============================================================
echo.
echo Root:
echo %CD%
echo.
echo Please wait...
echo.

> "%TMPPS1%" echo $ErrorActionPreference = 'Stop'
>> "%TMPPS1%" echo $root = (Get-Location).Path
>> "%TMPPS1%" echo $out = Join-Path $root 'PROJECT_STRUCTURE.txt'
>> "%TMPPS1%" echo $projects = @('crm-backend','crm-admin-panel','crm-user-panel')
>> "%TMPPS1%" echo $exclude = @('node_modules','.next','dist','build','coverage','.git','.idea','.vscode','logs','tmp','temp','.turbo','.cache')
>> "%TMPPS1%" echo $lines = New-Object System.Collections.Generic.List[string]

>> "%TMPPS1%" echo $lines.Add('FoundryCRM PROJECT STRUCTURE')
>> "%TMPPS1%" echo $lines.Add('============================================================')

>> "%TMPPS1%" echo foreach ($project in $projects) {
>> "%TMPPS1%" echo     $projectPath = Join-Path $root $project
>> "%TMPPS1%" echo     $lines.Add('')
>> "%TMPPS1%" echo     $lines.Add('############################################################')
>> "%TMPPS1%" echo     $lines.Add($project)
>> "%TMPPS1%" echo     $lines.Add('############################################################')

>> "%TMPPS1%" echo     if (-not (Test-Path -LiteralPath $projectPath)) {
>> "%TMPPS1%" echo         $lines.Add('[NOT FOUND]')
>> "%TMPPS1%" echo         continue
>> "%TMPPS1%" echo     }

>> "%TMPPS1%" echo     Get-ChildItem -LiteralPath $projectPath -Recurse -Force -ErrorAction SilentlyContinue ^| Sort-Object FullName ^| ForEach-Object {

>> "%TMPPS1%" echo         $relative = $_.FullName.Substring($root.Length).TrimStart('\')
>> "%TMPPS1%" echo         $parts = $relative -split '\\'

>> "%TMPPS1%" echo         $skip = $false

>> "%TMPPS1%" echo         foreach ($part in $parts) {
>> "%TMPPS1%" echo             if ($exclude -contains $part) {
>> "%TMPPS1%" echo                 $skip = $true
>> "%TMPPS1%" echo                 break
>> "%TMPPS1%" echo             }
>> "%TMPPS1%" echo         }

>> "%TMPPS1%" echo         if ($skip) { return }

>> "%TMPPS1%" echo         if ($_.PSIsContainer) {
>> "%TMPPS1%" echo             $lines.Add('[DIR]  ' + $relative)
>> "%TMPPS1%" echo         }
>> "%TMPPS1%" echo         else {
>> "%TMPPS1%" echo             $lines.Add('[FILE] ' + $relative)
>> "%TMPPS1%" echo         }
>> "%TMPPS1%" echo     }
>> "%TMPPS1%" echo }

>> "%TMPPS1%" echo $lines ^| Set-Content -LiteralPath $out -Encoding UTF8

powershell.exe -NoLogo -NoProfile -ExecutionPolicy Bypass -File "%TMPPS1%"

set "EXITCODE=%ERRORLEVEL%"

if exist "%TMPPS1%" del /q "%TMPPS1%" >nul 2>&1

echo.

if not "%EXITCODE%"=="0" (
    echo ============================================================
    echo ERROR - Structure export failed.
    echo ============================================================
    pause
    exit /b %EXITCODE%
)

echo ============================================================
echo SUCCESS
echo ============================================================
echo.
echo File created:
echo %OUTPUT%
echo.
echo Upload PROJECT_STRUCTURE.txt to ChatGPT.
echo.

pause
endlocal