$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$scriptsDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$rootDir = Split-Path -Parent $scriptsDir
$icoPath = Join-Path $scriptsDir 'app-icon.ico'
$vbsPath = Join-Path $scriptsDir 'launch-app.vbs'

# 1. Generate a crisp 256x256 PNG-backed Windows .ico icon
$size = 256
$bmp = New-Object System.Drawing.Bitmap($size, $size)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::Transparent)

# Rounded square path
$rect = New-Object System.Drawing.Rectangle(12, 12, 232, 232)
$radius = 54
$path = New-Object System.Drawing.Drawing2D.GraphicsPath
$diam = $radius * 2
$path.AddArc($rect.X, $rect.Y, $diam, $diam, 180, 90)
$path.AddArc($rect.Right - $diam, $rect.Y, $diam, $diam, 270, 90)
$path.AddArc($rect.Right - $diam, $rect.Bottom - $diam, $diam, $diam, 0, 90)
$path.AddArc($rect.X, $rect.Bottom - $diam, $diam, $diam, 90, 90)
$path.CloseFigure()

$brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  (New-Object System.Drawing.Point(12, 12)),
  (New-Object System.Drawing.Point(244, 244)),
  [System.Drawing.Color]::FromArgb(255, 79, 70, 229),
  [System.Drawing.Color]::FromArgb(255, 14, 165, 233)
)
$g.FillPath($brush, $path)

# Draw crisp white integral symbol
$font = New-Object System.Drawing.Font('Georgia', 132, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$sf = New-Object System.Drawing.StringFormat
$sf.Alignment = [System.Drawing.StringAlignment]::Center
$sf.LineAlignment = [System.Drawing.StringAlignment]::Center
$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$g.DrawString([char]0x222B, $font, $whiteBrush, (New-Object System.Drawing.RectangleF(0, 4, 256, 248)), $sf)

# Accent dot
$accentBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
$whitePen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, 5)
$g.FillEllipse($accentBrush, 172, 60, 28, 28)
$g.DrawEllipse($whitePen, 172, 60, 28, 28)

$ms = New-Object System.IO.MemoryStream
$bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$pngBytes = $ms.ToArray()

# Wrap PNG inside standard Windows ICO container (Vista+ supports PNG frames natively)
$fs = [System.IO.File]::Open($icoPath, [System.IO.FileMode]::Create)
$bw = New-Object System.IO.BinaryWriter($fs)
$bw.Write([UInt16]0)                 # Reserved
$bw.Write([UInt16]1)                 # Type: ICO
$bw.Write([UInt16]1)                 # Image count: 1
$bw.Write([Byte]0)                   # Width: 256 (0 means 256)
$bw.Write([Byte]0)                   # Height: 256 (0 means 256)
$bw.Write([Byte]0)                   # Color palette
$bw.Write([Byte]0)                   # Reserved
$bw.Write([UInt16]1)                 # Color planes
$bw.Write([UInt16]32)                # Bits per pixel
$bw.Write([UInt32]$pngBytes.Length)  # Size of PNG data
$bw.Write([UInt32]22)                # Offset of PNG data (6 + 16)
$bw.Write($pngBytes)
$bw.Close()
$fs.Close()

$g.Dispose(); $bmp.Dispose(); $brush.Dispose(); $font.Dispose(); $whiteBrush.Dispose(); $accentBrush.Dispose(); $whitePen.Dispose()

# 2. Install Windows App Shortcuts (Start Menu + Desktop)
$wsh = New-Object -ComObject WScript.Shell
$targets = @(
  (Join-Path ([Environment]::GetFolderPath('Desktop')) '微積分求生包.lnk'),
  (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs\微積分求生包.lnk')
)

foreach ($lnkPath in $targets) {
  $sc = $wsh.CreateShortcut($lnkPath)
  $sc.TargetPath = "$env:SystemRoot\System32\wscript.exe"
  $sc.Arguments = "`"$vbsPath`""
  $sc.WorkingDirectory = $rootDir
  $sc.IconLocation = "$icoPath,0"
  $sc.Description = 'Calculus Survival Kit — 微積分求生包（關閉視窗即自動結束背景程式）'
  $sc.Save()
  Write-Output "Installed shortcut: $lnkPath"
}
