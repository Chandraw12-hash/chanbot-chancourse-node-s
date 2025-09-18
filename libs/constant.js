const  helpTextMessage = `
Selamat datang! Silahkan gunakan perintah tersedia berikut ini:

-----

!help -> untuk memunculkan menu panduan penggunaan
!quote -> generete kutipan secara acak
!news -> generete berita terkini dari media
!quake -> generete berita saat ini dari BMKG
!follow [text] -> bot akan mengikuti text yang kamu inputkan
!hallo -> untuk menyapa bot

-----`
const InvalidCommandMessage = "Mohon maap command tidak tersedia 🙏"
const globalErrorMessage = ``
const globalSuccessMessage = ``
const pollingErrorMessage = ``
module.exports = { helpTextMessage, InvalidCommandMessage };