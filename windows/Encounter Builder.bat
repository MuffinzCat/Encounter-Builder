@echo off
rem Starts Encounter Builder in its own window (app mode of Edge or Chrome).
set "HTML=%~dp0encounter-builder.html"
set "URL=file:///%HTML:\=/%"
for %%B in (
  "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
  "%ProgramFiles%\Google\Chrome\Application\chrome.exe"
  "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
  "%LocalAppData%\Google\Chrome\Application\chrome.exe"
) do (
  if exist %%B (
    start "" %%B --app="%URL%" --window-size=1280,900
    exit /b
  )
)
rem No Edge or Chrome found: open in the default browser.
start "" "%HTML%"
