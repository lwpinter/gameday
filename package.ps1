$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
if ((Get-Content -Raw config.js) -notmatch 'developer:\s*false') { throw 'Switch off developer mode before publishing.' }
$files=@('assets','index.html','style.css','config.js','script.js','characters.js','animations.js','adventure-map.js','story-games.js','bonus.js','wrapped.js','studio.js','activities.js','questions.js','minigames.js','wheel.js','achievements.js','storage.js','memories.js','finale.js','service-worker.js','manifest.json','invitation.html','invitation.js','qr.js','qr-license.txt')
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem
$stream = [IO.File]::Open((Join-Path $PSScriptRoot 'One-More-Spin.zip'),[IO.FileMode]::Create)
try {
    $zip = [IO.Compression.ZipArchive]::new($stream,[IO.Compression.ZipArchiveMode]::Create)
    foreach ($item in $files) {
        $paths = if ($item -eq 'assets') { Get-ChildItem -LiteralPath assets -Recurse -File } else { Get-Item -LiteralPath $item }
        foreach ($file in $paths) {
            $name = $file.FullName.Substring($PSScriptRoot.Length+1).Replace('\','/')
            [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $name)
        }
    }
} finally {
    if ($zip) { $zip.Dispose() }
    $stream.Dispose()
}
Get-Item One-More-Spin.zip
