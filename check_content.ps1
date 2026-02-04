$file = "c:\Users\benbe\OneDrive\Desktop\myCV\Robenson-portlight\src\app\about\page.tsx"
$content = Get-Content $file -Raw

# Buscar una porción más pequeña y específica
if ($content -contains "loved making things") {
    Write-Host "Encontrado loved making things (contains)"
}

# Usar IndexOf para buscar
if ($content.IndexOf("loved making things") -ge 0) {
    Write-Host "Encontrado usando IndexOf"
} else {
    Write-Host "No encontrado"
}

# Mostrar los primeros 2000 caracteres para verificar
Write-Host "Primeros caracteres del contenido:"
Write-Host $content.Substring(1500, 300)
