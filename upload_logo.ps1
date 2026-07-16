Add-Type -AssemblyName System.Windows.Forms
$OpenFileDialog = New-Object System.Windows.Forms.OpenFileDialog
$OpenFileDialog.Title = "Please select your logo file (PNG or JPG)"
$OpenFileDialog.Filter = "Image Files (*.png;*.jpg;*.jpeg)|*.png;*.jpg;*.jpeg"
$OpenFileDialog.InitialDirectory = [Environment]::GetFolderPath("UserProfile") + "\Downloads"
$result = $OpenFileDialog.ShowDialog()

if ($result -eq "OK") {
    $source = $OpenFileDialog.FileName
    $destination = "C:\CODING BY JEET\JAVA PORJECT MINI\grade-guard-pro\public\logo.png"
    Copy-Item -Path $source -Destination $destination -Force
    Write-Host "LOGO_UPLOADED_SUCCESSFULLY"
} else {
    Write-Host "UPLOAD_CANCELLED"
}
