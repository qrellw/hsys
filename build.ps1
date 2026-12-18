$ErrorActionPreference = 'Stop'

$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $appDir

$srcPath = Join-Path $rootDir 'index (3).html'
$cssPath = Join-Path $appDir 'ai-addon.css'
$jsPath  = Join-Path $appDir 'ai-addon.js'
$outPath = Join-Path $appDir 'index.html'

if (-not (Test-Path -LiteralPath $srcPath)) {
  throw "Không tìm thấy file gốc: $srcPath"
}
if (-not (Test-Path -LiteralPath $cssPath)) {
  throw "Không tìm thấy file CSS: $cssPath"
}
if (-not (Test-Path -LiteralPath $jsPath)) {
  throw "Không tìm thấy file JS: $jsPath"
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$html = [System.IO.File]::ReadAllText($srcPath, $utf8NoBom)
$css  = [System.IO.File]::ReadAllText($cssPath, $utf8NoBom)
$js   = [System.IO.File]::ReadAllText($jsPath, $utf8NoBom)

$headIdx = $html.LastIndexOf('</head>', [System.StringComparison]::OrdinalIgnoreCase)
if ($headIdx -lt 0) {
  throw 'Không tìm thấy thẻ </head> trong index (3).html'
}

$styleTag = "`r`n<style id=""ai-addon-style"">`r`n$css`r`n</style>`r`n"
$html = $html.Insert($headIdx, $styleTag)

$bodyIdx = $html.LastIndexOf('</body>', [System.StringComparison]::OrdinalIgnoreCase)
if ($bodyIdx -lt 0) {
  throw 'Không tìm thấy thẻ </body> trong index (3).html'
}

$scriptTag = "`r`n<script id=""ai-addon-script"">`r`n$js`r`n</script>`r`n"
$html = $html.Insert($bodyIdx, $scriptTag)

[System.IO.File]::WriteAllText($outPath, $html, $utf8NoBom)
$bytes = (Get-Item -LiteralPath $outPath).Length
Write-Host "Build thành công: $outPath ($bytes bytes)"
