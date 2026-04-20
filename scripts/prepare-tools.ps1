$ErrorActionPreference = "Stop"

function Ensure-Dir([string]$PathValue) {
  if (-not (Test-Path $PathValue)) {
    New-Item -ItemType Directory -Path $PathValue -Force | Out-Null
  }
}

function Copy-IfExists([string]$SourcePath, [string]$DestinationPath) {
  if (Test-Path $SourcePath) {
    Ensure-Dir (Split-Path -Parent $DestinationPath)
    Copy-Item -Path $SourcePath -Destination $DestinationPath -Force
    return $true
  }
  return $false
}

$projectRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
$toolsDir = Join-Path $projectRoot "tools"
Ensure-Dir $toolsDir

Write-Host "Preparing external tools in: $toolsDir"

# 0) ffprobe (for metadata check / diagnostics)
$ffprobeCandidates = @(
  "C:\Program Files\ffmpeg\bin\ffprobe.exe",
  "C:\Program Files\FFmpeg\bin\ffprobe.exe"
)
$ffprobeSrc = $ffprobeCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1
if ($ffprobeSrc) {
  Copy-IfExists $ffprobeSrc (Join-Path $toolsDir "ffprobe.exe") | Out-Null
  Write-Host "ffprobe copied."
} else {
  Write-Host "ffprobe not found in Program Files."
}

# 0.5) ExifTool official package (portable + dependencies)
$exifZipUrl = "https://exiftool.org/exiftool-13.50_64.zip"
$exifZip = Join-Path $toolsDir "exiftool-13.50_64.zip"
$exifExtract = Join-Path $toolsDir "exiftool_extract_tmp"
try {
  if (-not (Test-Path $exifZip)) {
    curl.exe -L $exifZipUrl -o $exifZip | Out-Null
    Write-Host "ExifTool package downloaded."
  } else {
    Write-Host "ExifTool package already exists."
  }
  if (Test-Path $exifExtract) {
    Remove-Item $exifExtract -Recurse -Force
  }
  Expand-Archive -Path $exifZip -DestinationPath $exifExtract -Force
  $exifRoot = Get-ChildItem $exifExtract -Directory | Select-Object -First 1
  if ($exifRoot) {
    Copy-IfExists (Join-Path $exifRoot.FullName "exiftool(-k).exe") (Join-Path $toolsDir "exiftool(-k).exe") | Out-Null
    $srcExifFiles = Join-Path $exifRoot.FullName "exiftool_files"
    $dstExifFiles = Join-Path $toolsDir "exiftool_files"
    if (Test-Path $srcExifFiles) {
      Ensure-Dir $dstExifFiles
      robocopy $srcExifFiles $dstExifFiles /E /NFL /NDL /NJH /NJS /NC /NS | Out-Null
      Write-Host "ExifTool runtime files copied."
    }
  }
  if (Test-Path $exifExtract) {
    Remove-Item $exifExtract -Recurse -Force
  }
} catch {
  Write-Host "ExifTool package setup failed: $($_.Exception.Message)"
}

# 1) LibreOffice (copy full folder to keep runtime dependencies intact)
$libreOfficeSrc = "C:\Program Files\LibreOffice"
$libreOfficeDst = Join-Path $toolsDir "LibreOffice"
if (Test-Path $libreOfficeSrc) {
  Ensure-Dir $libreOfficeDst
  robocopy $libreOfficeSrc $libreOfficeDst /E /NFL /NDL /NJH /NJS /NC /NS | Out-Null
  Write-Host "LibreOffice copied."
} else {
  Write-Host "LibreOffice not found in Program Files."
}

# 2) Ghostscript (copy latest gs* folder)
$gsBase = "C:\Program Files\gs"
$ghostDst = Join-Path $toolsDir "ghostscript"
if (Test-Path $gsBase) {
  $latestGs = Get-ChildItem $gsBase -Directory | Sort-Object Name -Descending | Select-Object -First 1
  if ($latestGs) {
    $target = Join-Path $ghostDst $latestGs.Name
    Ensure-Dir $target
    robocopy $latestGs.FullName $target /E /NFL /NDL /NJH /NJS /NC /NS | Out-Null
    Copy-IfExists (Join-Path $latestGs.FullName "bin\gswin64c.exe") (Join-Path $ghostDst "gswin64c.exe") | Out-Null
    Write-Host "Ghostscript copied: $($latestGs.Name)"
  }
} else {
  Write-Host "Ghostscript not found in Program Files."
}

# 3) 7-Zip
$sevenZipSrc = "C:\Program Files\7-Zip"
$sevenZipDst = Join-Path $toolsDir "7-Zip"
if (Test-Path $sevenZipSrc) {
  Ensure-Dir $sevenZipDst
  Copy-IfExists (Join-Path $sevenZipSrc "7z.exe") (Join-Path $sevenZipDst "7z.exe") | Out-Null
  Copy-IfExists (Join-Path $sevenZipSrc "7z.dll") (Join-Path $sevenZipDst "7z.dll") | Out-Null
  Copy-IfExists (Join-Path $sevenZipSrc "7z.exe") (Join-Path $toolsDir "7z.exe") | Out-Null
  Copy-IfExists (Join-Path $sevenZipSrc "7z.dll") (Join-Path $toolsDir "7z.dll") | Out-Null
  Write-Host "7-Zip copied."
} else {
  Write-Host "7-Zip not found in Program Files."
}

# 4) yt-dlp for real Download tools (TikTok / video platforms)
$ytDlpTarget = Join-Path $toolsDir "yt-dlp.exe"
if (-not (Test-Path $ytDlpTarget)) {
  try {
    curl.exe -L "https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe" -o $ytDlpTarget | Out-Null
    Write-Host "yt-dlp downloaded."
  } catch {
    Write-Host "Failed to download yt-dlp: $($_.Exception.Message)"
  }
} else {
  Write-Host "yt-dlp already exists."
}

# 5) Offline OCR language data for PDF (Tesseract.js)
$tessDataDir = Join-Path $toolsDir "tessdata"
Ensure-Dir $tessDataDir

$langFiles = @(
  @{ Name = "eng.traineddata.gz"; Url = "https://tessdata.projectnaptha.com/4.0.0/eng.traineddata.gz" },
  @{ Name = "ara.traineddata.gz"; Url = "https://tessdata.projectnaptha.com/4.0.0/ara.traineddata.gz" }
)

foreach ($lang in $langFiles) {
  $target = Join-Path $tessDataDir $lang.Name
  if (-not (Test-Path $target)) {
    try {
      curl.exe -L $lang.Url -o $target | Out-Null
      Write-Host "Downloaded OCR language: $($lang.Name)"
    } catch {
      Write-Host "Failed to download OCR language: $($lang.Name)"
    }
  } else {
    Write-Host "OCR language already exists: $($lang.Name)"
  }
}

Write-Host "prepare-tools finished."
