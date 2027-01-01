param(
  [string]$SourceFile = ''
)

$ErrorActionPreference = 'Stop'

$appDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $appDir

if ($SourceFile) {
  $srcPath = if ([System.IO.Path]::IsPathRooted($SourceFile)) { $SourceFile } else { Join-Path $rootDir $SourceFile }
} else {
  $defaultNew = Join-Path $rootDir 'index.html'
  $defaultOld = Join-Path $rootDir 'index (3).html'
  $srcPath = if (Test-Path -LiteralPath $defaultNew) { $defaultNew } else { $defaultOld }
}
$cssPath     = Join-Path $appDir 'ai-addon.css'
$jsPath      = Join-Path $appDir 'ai-addon.js'
$etDataPath  = Join-Path $appDir 'et2100-data.js'
$hsysPatchPath = Join-Path $appDir 'hsys-patch.js'
$etVizCss    = Join-Path $appDir 'et2100-viz.css'
$etVizJs     = Join-Path $appDir 'et2100-viz.js'
$etPracCss   = Join-Path $appDir 'et2100-practice.css'
$etPracJs    = Join-Path $appDir 'et2100-practice.js'
$hsysMcqCss  = Join-Path $appDir 'hsys-mcq.css'
$hsysMcqData = Join-Path $appDir 'hsys-mcq-data.js'
$hsysMcqJs   = Join-Path $appDir 'hsys-mcq.js'
$outPath     = Join-Path $appDir 'index.html'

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

# Inject HSYS patches & extra subjects (e.g. ET2100) right after <script id="study-data">...</script>
$postStudyData = ''
if (Test-Path -LiteralPath $hsysPatchPath) {
  $hsysPatchJs = [System.IO.File]::ReadAllText($hsysPatchPath, $utf8NoBom)
  $postStudyData += "`r`n<script id=""hsys-patch"">`r`n$hsysPatchJs`r`n</script>"
}
if (Test-Path -LiteralPath $etDataPath) {
  $etJs = [System.IO.File]::ReadAllText($etDataPath, $utf8NoBom)
  $postStudyData += "`r`n<script id=""et2100-data"">`r`n$etJs`r`n</script>"
}
if ($postStudyData) {
  $sdStart = $html.IndexOf('<script id="study-data">', [System.StringComparison]::OrdinalIgnoreCase)
  if ($sdStart -lt 0) {
    throw "Không tìm thấy thẻ <script id=`"study-data`"> trong $srcPath"
  }
  $closeTag = '</script>'
  $sdEnd = $html.IndexOf($closeTag, $sdStart, [System.StringComparison]::OrdinalIgnoreCase)
  if ($sdEnd -lt 0) {
    throw "Không tìm thấy thẻ đóng </script> của study-data trong $srcPath"
  }
  $html = $html.Insert($sdEnd + $closeTag.Length, $postStudyData)
}

$headIdx = $html.LastIndexOf('</head>', [System.StringComparison]::OrdinalIgnoreCase)
if ($headIdx -lt 0) {
  throw "Không tìm thấy thẻ </head> trong $srcPath"
}

$styleTag = "`r`n<style id=""ai-addon-style"">`r`n$css`r`n</style>`r`n"
if (Test-Path -LiteralPath $etVizCss) {
  $vizCssText = [System.IO.File]::ReadAllText($etVizCss, $utf8NoBom)
  $styleTag += "<style id=""et2100-viz-style"">`r`n$vizCssText`r`n</style>`r`n"
}
if (Test-Path -LiteralPath $etPracCss) {
  $pracCssText = [System.IO.File]::ReadAllText($etPracCss, $utf8NoBom)
  $styleTag += "<style id=""et2100-practice-style"">`r`n$pracCssText`r`n</style>`r`n"
}
if (Test-Path -LiteralPath $hsysMcqCss) {
  $mcqCssText = [System.IO.File]::ReadAllText($hsysMcqCss, $utf8NoBom)
  $styleTag += "<style id=""hsys-mcq-style"">`r`n$mcqCssText`r`n</style>`r`n"
}
$html = $html.Insert($headIdx, $styleTag)

$bodyIdx = $html.LastIndexOf('</body>', [System.StringComparison]::OrdinalIgnoreCase)
if ($bodyIdx -lt 0) {
  throw "Không tìm thấy thẻ </body> trong $srcPath"
}

$scriptTag = "`r`n<script id=""ai-addon-script"">`r`n$js`r`n</script>`r`n"
if (Test-Path -LiteralPath $etVizJs) {
  $vizJsText = [System.IO.File]::ReadAllText($etVizJs, $utf8NoBom)
  $scriptTag += "<script id=""et2100-viz-script"">`r`n$vizJsText`r`n</script>`r`n"
}
if (Test-Path -LiteralPath $etPracJs) {
  $pracJsText = [System.IO.File]::ReadAllText($etPracJs, $utf8NoBom)
  $scriptTag += "<script id=""et2100-practice-script"">`r`n$pracJsText`r`n</script>`r`n"
}
if (Test-Path -LiteralPath $hsysMcqData) {
  $mcqDataText = [System.IO.File]::ReadAllText($hsysMcqData, $utf8NoBom)
  $scriptTag += "<script id=""hsys-mcq-data"">`r`n$mcqDataText`r`n</script>`r`n"
}
if (Test-Path -LiteralPath $hsysMcqJs) {
  $mcqJsText = [System.IO.File]::ReadAllText($hsysMcqJs, $utf8NoBom)
  $scriptTag += "<script id=""hsys-mcq-script"">`r`n$mcqJsText`r`n</script>`r`n"
}
$html = $html.Insert($bodyIdx, $scriptTag)

[System.IO.File]::WriteAllText($outPath, $html, $utf8NoBom)
$bytes = (Get-Item -LiteralPath $outPath).Length
Write-Host "Build thành công từ '$(Split-Path -Leaf $srcPath)' -> $outPath ($bytes bytes)"
