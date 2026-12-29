$ErrorActionPreference='Stop'
$edge='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
$profile=Join-Path $env:TEMP ('SpinGameTestProfile'+[guid]::NewGuid())
$listener=New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback,0)
$listener.Start()
$port=$listener.LocalEndpoint.Port
$mime=@{'.html'='text/html; charset=utf-8';'.js'='application/javascript';'.css'='text/css';'.svg'='image/svg+xml';'.woff2'='font/woff2';'.png'='image/png';'.json'='application/json'}
try {
 $process=Start-Process -FilePath $edge -WindowStyle Hidden -PassThru -ArgumentList @('--headless','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-gpu','--no-first-run',"--user-data-dir=`"$profile`"","http://127.0.0.1:$port/browser-check.html")
 $limit=(Get-Date).AddSeconds(175)
 while((Get-Date) -lt $limit){
 if(!$listener.Pending()){Start-Sleep -Milliseconds 20;continue}
 $client=$listener.AcceptTcpClient()
 try{
 $stream=$client.GetStream();$stream.ReadTimeout=500
 $reader=New-Object IO.StreamReader($stream)
 try{$request=$reader.ReadLine()}catch{continue}
 if(!$request){continue}
 $path=$request.Split(' ')[1].TrimStart('/')
 if($path -eq 'browser-check.html'){$testing=$true;$path='index.html'}else{$testing=$false}
 if($path.StartsWith('report?')){
 $result=[Uri]::UnescapeDataString($path.Substring(7))
 Write-Output $result
 if($result -match 'PASS|FAIL|ERROR'){break}
 }
 if(!$path){$path='index.html'}
 $status='404 Missing';$bytes=[byte[]]@();$type='text/plain'
 if($path -match '^[a-zA-Z0-9_/-]+\.(html|js|css|svg|png|woff2|json)$'){
 $file=Join-Path $PSScriptRoot $path
 if(Test-Path -LiteralPath $file){$status='200 OK';$bytes=[IO.File]::ReadAllBytes($file);$type=$mime[[IO.Path]::GetExtension($file)]}
 }
 if($testing){$bytes=[Text.Encoding]::UTF8.GetBytes([Text.Encoding]::UTF8.GetString($bytes).Replace('</body>','<script src="test.js"></script></body>'))}
 $head=[Text.Encoding]::ASCII.GetBytes("HTTP/1.1 $status`r`nContent-Type: $type`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n")
 $stream.Write($head,0,$head.Length);$stream.Write($bytes,0,$bytes.Length)
 }finally{$client.Close()}
 }
}finally{$listener.Stop();if($process -and !$process.HasExited){$process.Kill()}}
if ($result -notmatch 'PASS' -or $result -match 'ERROR|FAIL') {exit 1}
exit 0
