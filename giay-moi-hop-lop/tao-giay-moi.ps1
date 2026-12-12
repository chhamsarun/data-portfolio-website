$ErrorActionPreference = "Stop"

$baseDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$csvPath = Join-Path $baseDir "danh-sach-khach-moi.csv"
$templatePath = Join-Path $baseDir "mau-giay-moi.html"
$individualDir = Join-Path $baseDir "giay-moi-tung-khach"
$combinedHtmlPath = Join-Path $baseDir "tat-ca-giay-moi-de-in.html"
$combinedPdfPath = Join-Path $baseDir "tat-ca-giay-moi.pdf"

if (-not (Test-Path $individualDir)) {
    New-Item -ItemType Directory -Path $individualDir | Out-Null
}

function Remove-VietnameseDiacritics([string]$text) {
    $normalized = $text.Normalize([Text.NormalizationForm]::FormD)
    $sb = New-Object System.Text.StringBuilder
    foreach ($ch in $normalized.ToCharArray()) {
        $cat = [Globalization.CharUnicodeInfo]::GetUnicodeCategory($ch)
        if ($cat -ne [Globalization.UnicodeCategory]::NonSpacingMark) {
            [void]$sb.Append($ch)
        }
    }
    $clean = $sb.ToString().Normalize([Text.NormalizationForm]::FormC)
    $clean = $clean -creplace 'đ', 'd' -creplace 'Đ', 'D'
    $clean = $clean -replace '[^a-zA-Z0-9]+', '-'
    return $clean.Trim('-')
}

function Escape-Html([string]$text) {
    return $text.Replace('&', '&amp;').Replace('<', '&lt;').Replace('>', '&gt;').Replace('"', '&quot;').Replace("'", '&#39;')
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$templateHtml = [System.IO.File]::ReadAllText($templatePath, [System.Text.Encoding]::UTF8)

# Extract style and section template from mau-giay-moi.html
$styleMatch = [regex]::Match($templateHtml, '<style>(.*?)</style>', [System.Text.RegularExpressions.RegexOptions]::Singleline)
$sectionMatch = [regex]::Match($templateHtml, '(<section class="invitation-page">.*?</section>)', [System.Text.RegularExpressions.RegexOptions]::Singleline)

if (-not $styleMatch.Success -or -not $sectionMatch.Success) {
    throw "Khong the doc cau truc template tu mau-giay-moi.html"
}

$templateStyle = $styleMatch.Groups[1].Value
$templateSection = $sectionMatch.Groups[1].Value

$guests = Import-Csv -Path $csvPath -Encoding UTF8
$allSections = New-Object System.Text.StringBuilder

foreach ($guest in $guests) {
    $sttPadded = ([int]$guest.stt).ToString("D2")
    $loiMoi = Escape-Html $guest.loi_moi
    $xungHo = Escape-Html $guest.xung_ho
    $xungHoThuong = Escape-Html ($guest.xung_ho.ToLower())
    $hoTen = Escape-Html $guest.ho_ten
    $vaiTro = Escape-Html $guest.vai_tro

    $renderedFull = $templateHtml `
        -replace '\{\{STT\}\}', $sttPadded `
        -replace '\{\{LOI_MOI\}\}', $loiMoi `
        -replace '\{\{XUNG_HO_THUONG\}\}', $xungHoThuong `
        -replace '\{\{XUNG_HO\}\}', $xungHo `
        -replace '\{\{HO_TEN\}\}', $hoTen `
        -replace '\{\{VAI_TRO\}\}', $vaiTro

    $renderedSection = $templateSection `
        -replace '\{\{STT\}\}', $sttPadded `
        -replace '\{\{LOI_MOI\}\}', $loiMoi `
        -replace '\{\{XUNG_HO_THUONG\}\}', $xungHoThuong `
        -replace '\{\{XUNG_HO\}\}', $xungHo `
        -replace '\{\{HO_TEN\}\}', $hoTen `
        -replace '\{\{VAI_TRO\}\}', $vaiTro

    $slug = Remove-VietnameseDiacritics "$($guest.xung_ho)-$($guest.ho_ten)"
    $guestFile = Join-Path $individualDir "$sttPadded-$slug.html"
    [System.IO.File]::WriteAllText($guestFile, $renderedFull, $utf8NoBom)

    [void]$allSections.AppendLine($renderedSection)
}

$toolbarCss = @"
    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: #7c181e;
      color: #fffdf8;
      padding: 12px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-family: "Segoe UI", Arial, sans-serif;
      box-shadow: 0 2px 10px rgba(0,0,0,0.18);
    }
    .print-toolbar-info {
      font-size: 14px;
    }
    .print-btn {
      background: #f5d08a;
      color: #4a1014;
      border: none;
      padding: 8px 18px;
      font-size: 14px;
      font-weight: 700;
      border-radius: 6px;
      cursor: pointer;
    }
    .print-btn:hover {
      background: #ffe0a3;
    }
    @media print {
      .print-toolbar {
        display: none !important;
      }
    }
"@

$combinedHtml = @"
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>In Tất Cả Giấy Mời Họp Lớp ($($guests.Count) khách)</title>
  <style>
$templateStyle
$toolbarCss
  </style>
</head>
<body>
  <div class="print-toolbar">
    <div class="print-toolbar-info">
      <strong>Bộ giấy mời họp lớp 12A1</strong> — Tổng cộng $($guests.Count) khách mời (mỗi khách 1 trang A4)
    </div>
    <button class="print-btn" onclick="window.print()">In tất cả $($guests.Count) giấy mời (Ctrl+P)</button>
  </div>
$($allSections.ToString())
</body>
</html>
"@

[System.IO.File]::WriteAllText($combinedHtmlPath, $combinedHtml, $utf8NoBom)

Write-Host "Da tao $($guests.Count) giay moi rieng trong: $individualDir"
Write-Host "Da tao ban in gop tai: $combinedHtmlPath"

# Try exporting PDF with Microsoft Edge or Google Chrome if installed
$browserExe = $null
foreach ($candidate in @(
    "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "C:\Program Files\Google\Chrome\Application\chrome.exe"
)) {
    if (Test-Path $candidate) {
        $browserExe = $candidate
        break
    }
}

if ($browserExe) {
    $fileUri = [System.Uri]::new($combinedHtmlPath).AbsoluteUri
    $tempProfile = Join-Path $env:TEMP "pdf-export-profile"
    & $browserExe --headless=new --disable-gpu --no-pdf-header-footer "--user-data-dir=$tempProfile" "--print-to-pdf=$combinedPdfPath" $fileUri | Out-Null
    if (Test-Path $combinedPdfPath) {
        Write-Host "Da xuat file PDF san sang in tai: $combinedPdfPath"
    }
} else {
    Write-Host "Khong tim thay Edge/Chrome de xuat PDF tu dong; vui long mo file HTML va nhan Ctrl+P."
}
