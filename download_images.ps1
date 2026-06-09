$urls = @(
    'https://b.zmtcdn.com/data/pictures/8/20507558/3700d1d19474ff2d042e72c85e510e91.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/611ba84e564264dacf90057667e4db7d.jpg',
    'https://b.zmtcdn.com/data/pictures/chains/8/20507558/b7471d05f07a3771eef694dfba59f6a8.jpg',
    'https://b.zmtcdn.com/data/pictures/chains/8/20507558/1cb5084d4aa9bdc343b2286672b5f38d.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/46afe39a3c71aef7cd0d28beca6caf47.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/c3e9b2dd2ccd6dbb6c7cb97fc46c2c19.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/6bc8fc7b60c3e2fa89c5d3a413e1ca9a.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/e57d0aef50f24a10cfec19fd51e85e7b.jpg',
    'https://b.zmtcdn.com/data/pictures/8/20507558/d6fab53dfbd8ca3db3fadd3e6e1f06c0.jpg'
)

for ($i = 0; $i -lt $urls.Count; $i++) {
    $file = "public/images/carbon_$($i+1).jpg"
    Write-Host "Downloading $($urls[$i]) to $file"
    try {
        Invoke-WebRequest -Uri $urls[$i] -OutFile $file -Headers @{'Referer'='https://www.zomato.com'}
        Write-Host "  OK"
    } catch {
        Write-Host "  FAILED: $_"
    }
}
Write-Host "Done"
