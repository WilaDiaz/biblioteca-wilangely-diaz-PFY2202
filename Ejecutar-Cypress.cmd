@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\cypress.cmd call npm.cmd ci
if exist "%USERPROFILE%\Documents\Codex\2026-12-14\hol\work\cycache\15.21.2\Cypress\Cypress.exe" set "CYPRESS_CACHE_FOLDER=%USERPROFILE%\Documents\Codex\2026-12-14\hol\work\cycache"
call node_modules\.bin\cypress.cmd install
call npm.cmd run e2e
pause
