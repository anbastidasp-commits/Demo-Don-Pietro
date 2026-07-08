# Quita el fondo blanco del logo (flood-fill desde bordes) y guarda PNG transparente.
Add-Type -AssemblyName System.Drawing
$src = "E:\CLAUDE\don-pietro-pizzeria\logo.jpeg"
$bmp0 = New-Object System.Drawing.Bitmap($src)
$w = $bmp0.Width
$h = $bmp0.Height
$bmp = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.DrawImage($bmp0, 0, 0, $w, $h)
$g.Dispose()
$bmp0.Dispose()

$rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$data = $bmp.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$stride = $data.Stride
$len = $stride * $h
$bytes = New-Object byte[] $len
[System.Runtime.InteropServices.Marshal]::Copy($data.Scan0, $bytes, 0, $len)

$n = $w * $h
$bg = New-Object 'bool[]' $n
$stack = New-Object System.Collections.Generic.Stack[int]
$T = 244

for ($x = 0; $x -lt $w; $x++) {
  $stack.Push($x)
  $stack.Push((($h - 1) * $w) + $x)
}
for ($y = 0; $y -lt $h; $y++) {
  $stack.Push($y * $w)
  $stack.Push(($y * $w) + ($w - 1))
}

while ($stack.Count -gt 0) {
  $i = $stack.Pop()
  if ($bg[$i]) { continue }
  $row = [int]($i / $w)
  $col = $i - ($row * $w)
  $p = ($row * $stride) + ($col * 4)
  if ($bytes[$p] -ge $T -and $bytes[$p + 1] -ge $T -and $bytes[$p + 2] -ge $T) {
    $bg[$i] = $true
    $bytes[$p + 3] = 0
    if ($col -gt 0 -and -not $bg[$i - 1]) { $stack.Push($i - 1) }
    if ($col -lt ($w - 1) -and -not $bg[$i + 1]) { $stack.Push($i + 1) }
    if ($row -gt 0 -and -not $bg[$i - $w]) { $stack.Push($i - $w) }
    if ($row -lt ($h - 1) -and -not $bg[$i + $w]) { $stack.Push($i + $w) }
  }
}

# Erosion del halo (2 pasadas)
$Te = 234
for ($pass = 0; $pass -lt 2; $pass++) {
  $toClear = New-Object System.Collections.Generic.List[int]
  for ($i = 0; $i -lt $n; $i++) {
    $row = [int]($i / $w)
    $col = $i - ($row * $w)
    $p = ($row * $stride) + ($col * 4)
    if ($bytes[$p + 3] -eq 0) { continue }
    if ($bytes[$p] -lt $Te -or $bytes[$p + 1] -lt $Te -or $bytes[$p + 2] -lt $Te) { continue }
    $edge = $false
    if ($col -gt 0 -and $bytes[$p - 4] -eq 0) { $edge = $true }
    elseif ($col -lt ($w - 1) -and $bytes[$p + 4] -eq 0) { $edge = $true }
    elseif ($row -gt 0 -and $bytes[$p - $stride + 3] -eq 0) { $edge = $true }
    elseif ($row -lt ($h - 1) -and $bytes[$p + $stride + 3] -eq 0) { $edge = $true }
    if ($edge) { $toClear.Add($p) }
  }
  foreach ($p in $toClear) { $bytes[$p + 3] = 0 }
}

[System.Runtime.InteropServices.Marshal]::Copy($bytes, 0, $data.Scan0, $len)
$bmp.UnlockBits($data)
$dest = "E:\CLAUDE\don-pietro-pizzeria\public\images\logo.png"
$bmp.Save($dest, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output ("Listo {0}x{1} -> {2}" -f $w, $h, $dest)
