$file = "c:\Users\benbe\OneDrive\Desktop\myCV\Robenson-portlight\src\app\about\page.tsx"
$content = Get-Content $file -Encoding UTF8 -Raw

# Verificar si el contenido existe
if ($content -match "I've loved making things") {
    Write-Host "Encontrado el texto de origen"
    
    # Usar expresión regular para capturar todo desde el primer <p> hasta el último </p>
    $pattern = '(?s)            <p>\s+I''ve loved making things.*?</p>'
    
    # Verificar que el patrón funciona
    if ($content -match $pattern) {
        Write-Host "Patrón coincide"
        $newContent = $content -replace $pattern, '            {t.about.bio.map((paragraph: string, index: number) => (`n              <p key={index}>{paragraph}</p>`n            ))}'
        Set-Content $file -Value $newContent -Encoding UTF8
        Write-Host "Archivo actualizado"
    } else {
        Write-Host "Patrón no coincide"
    }
} else {
    Write-Host "No se encontró el texto de origen"
}
