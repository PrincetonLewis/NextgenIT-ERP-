param(
  [string]$NodePath = "$PSScriptRoot\node\node-v24.12.0-win-x64\node.exe",
  [int]$Port = 3000
)

Set-Location $PSScriptRoot
if (!(Test-Path .\logs)) { New-Item -ItemType Directory -Path .\logs | Out-Null }

$procs = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -and $_.CommandLine -match 'server.js' }
if ($procs) { $procs | ForEach-Object { Write-Output "Stopping pid=$($_.ProcessId)"; Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue } }

Write-Output "Starting server with $NodePath"
Start-Process -FilePath $NodePath -ArgumentList 'server.js' -WorkingDirectory (Get-Location) -RedirectStandardOutput .\logs\server.out.log -RedirectStandardError .\logs\server.err.log -PassThru
Start-Sleep -Seconds 2
Write-Output 'Server started; tailing logs...'
Get-Content .\logs\server.out.log -Tail 200 -Wait
