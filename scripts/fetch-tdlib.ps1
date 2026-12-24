param(
    [ValidateRange(1, 64)]
    [int]$Jobs = 4
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$buildScript = Join-Path $PSScriptRoot "build-tdlib.ps1"
& $buildScript -Jobs $Jobs
if ($LASTEXITCODE -ne 0) {
    throw "Pinned TDLib source build failed."
}
