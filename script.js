window.onload = function() {
    // Ambil parameter dari URL
    const urlParams = new URLSearchParams(window.location.search);
    
    // Cari parameter yang bernama 'to'
    const guestName = urlParams.get('to');

    // Cari elemen HTML dengan id 'guest-name'
    const guestNameElement = document.getElementById('guest-name');

    // Jika parameter 'to' ada di URL dan elemennya ditemukan
    if (guestName && guestNameElement) {
        // Ganti teks di dalam elemen dengan nama tamu dari URL
        // Ganti tanda '+' dengan spasi agar terbaca normal
        guestNameElement.textContent = guestName.replace(/\+/g, ' ');
    }
};