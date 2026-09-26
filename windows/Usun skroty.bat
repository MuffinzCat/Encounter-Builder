@echo off
rem Removes the Encounter Builder shortcuts from the Desktop and the Start menu (your data stays in the browser).
powershell -NoProfile -ExecutionPolicy Bypass -Command "foreach($p in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $f=Join-Path $p 'Encounter Builder.lnk'; if(Test-Path -LiteralPath $f){Remove-Item -LiteralPath $f} }; Write-Host 'Skroty usuniete.'"
echo.
pause
