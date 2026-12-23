Set WshShell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
scriptsDir = fso.GetParentFolderName(WScript.ScriptFullName)
rootDir = fso.GetParentFolderName(scriptsDir)

' Start lightweight auto-close Node server silently (no console window)
cmd = "cmd /c ""set PATH=C:\Program Files\nodejs;%PATH% && cd /d """ & rootDir & """ && node scripts\serve-auto-close.mjs"""
WshShell.Run cmd, 0, False

WScript.Sleep 450

' Launch Chrome in standalone App Mode (frameless desktop app experience)
chromePaths = Array( _
  "C:\Program Files\Google\Chrome\Application\chrome.exe", _
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe", _
  WshShell.ExpandEnvironmentStrings("%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"), _
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", _
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe" _
)

launched = False
For Each p In chromePaths
  If fso.FileExists(p) Then
    WshShell.Run """" & p & """ --app=http://localhost:4175", 1, False
    launched = True
    Exit For
  End If
Next

If Not launched Then
  WshShell.Run "http://localhost:4175", 1, False
End If
