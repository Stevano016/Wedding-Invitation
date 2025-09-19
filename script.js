// Global Variables
let bgMusic = null;
let isPlaying = false;

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const welcomeSection = document.getElementById('welcome');
const mainInvitation = document.getElementById('main-invitation');
const openBtn = document.getElementById('openInvitation');
const musicToggle = document.getElementById('musicToggle');
const guestNameElement = document.getElementById('guestName');
const adminPanel = document.getElementById('adminPanel');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Hide loading screen after a short delay
    setTimeout(() => {
        loadingScreen.style.display = 'none';
    }, 2000);

    // Initialize audio
    bgMusic = document.getElementById('bgMusic');
    
    // Load guest name from URL
    loadGuestName();
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup scroll animations
    setupScrollAnimations();
    
    // Admin panel trigger (triple click on title)
    let clickCount = 0;
    document.querySelector('.main-title').addEventListener('click', function() {
        clickCount++;
        setTimeout(() => { clickCount = 0; }, 1000);
        if (clickCount === 5) {
            toggleAdmin();
        }
    });
});

// Setup Event Listeners
function setupEventListeners() {
    // Open invitation button
    openBtn.addEventListener('click', openInvitation);
    
    // Music toggle
    musicToggle.addEventListener('click', toggleMusic);
    
    // RSVP form submission
    document.getElementById('rsvpForm').addEventListener('submit', handleRSVP);
    
    // Modal close
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    document.getElementById('imageModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            if (!adminPanel.classList.contains('hidden')) {
                toggleAdmin();
            }
        }
    });
}

// Load Guest Name from URL
function loadGuestName() {
    const urlParams = new URLSearchParams(window.location.search);
    const guestName = urlParams.get('nama') || urlParams.get('guest');
    
    if (guestName) {
        guestNameElement.textContent = decodeURIComponent(guestName);
        document.getElementById('rsvpName').value = decodeURIComponent(guestName);
        document.getElementById('adminNameInput').value = decodeURIComponent(guestName);
    }
}

// Open Invitation Animation
function openInvitation() {
    welcomeSection.style.transform = 'translateY(-100%)';
    welcomeSection.style.transition = 'transform 1s ease-in-out';
    
    setTimeout(() => {
        welcomeSection.style.display = 'none';
        mainInvitation.classList.remove('hidden');
        mainInvitation.classList.add('fade-in');
        
        // Auto-play music after opening
        if (!isPlaying) {
            toggleMusic();
        }
    }, 1000);
}

// Music Controls
function toggleMusic() {
    if (!bgMusic) return;
    
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.textContent = '🔇';
        musicToggle.classList.remove('playing');
    } else {
        const playPromise = bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicToggle.textContent = '🎵';
                musicToggle.classList.add('playing');
            }).catch(error => {
                console.log('Audio play failed:', error);
            });
        }
    }
    isPlaying = !isPlaying;
}

// Map Functions
function openMap(location) {
    let coordinates = '';
    let placeName = '';
    
    if (location === 'masjid') {
        coordinates = '-6.200000,106.816666'; // Example coordinates for Jakarta
        placeName = 'Masjid Al-Ikhlas';
    } else if (location === 'gedung') {
        coordinates = '-6.208763,106.845599'; // Example coordinates for Jakarta
        placeName = 'Gedung Serbaguna Melati';
    }
    
    // Try to open in Google Maps app, fallback to web
    const googleMapsUrl = `https://maps.google.com/maps?q=${coordinates}&t=m&z=16`;
    const wazeUrl = `https://waze.com/ul?ll=${coordinates}&navigate=yes`;
    
    // Create modal for map options
    const mapModal = document.createElement('div');
    mapModal.className = 'modal';
    mapModal.style.display = 'block';
    mapModal.innerHTML = `
        <div class="modal-content" style="max-width: 400px; padding: 30px; background: white; border-radius: 20px;">
            <span class="close-modal" onclick="this.parentElement.parentElement.remove()">&times;</span>
            <h3 style="text-align: center; margin-bottom: 20px; color: #8B4B6B;">Buka Lokasi</h3>
            <p style="text-align: center; margin-bottom: 30px;">${placeName}</p>
            <div style="display: flex; flex-direction: column; gap: 15px;">
                <a href="${googleMapsUrl}" target="_blank" class="map-btn" style="text-decoration: none; display: block;">
                    🗺️ Google Maps
                </a>
                <a href="${wazeUrl}" target="_blank" class="map-btn" style="text-decoration: none; display: block;">
                    🚗 Waze
                </a>
            </div>
        </div>
    `;
    document.body.appendChild(mapModal);
    
    mapModal.addEventListener('click', function(e) {
        if (e.target === mapModal) {
            mapModal.remove();
        }
    });
}

// Gallery Modal
function openModal(imageSrc) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    modal.style.display = 'block';
    modalImg.src = imageSrc;
    
    // Add zoom functionality
    modalImg.style.cursor = 'zoom-in';
    modalImg.onclick = function() {
        if (this.style.transform === 'scale(2)') {
            this.style.transform = 'scale(1)';
            this.style.cursor = 'zoom-in';
        } else {
            this.style.transform = 'scale(2)';
            this.style.cursor = 'zoom-out';
        }
    };
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
    document.getElementById('modalImage').style.transform = 'scale(1)';
}

// RSVP Form Handling
function handleRSVP(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const rsvpData = {
        name: formData.get('name'),
        email: formData.get('email'),
        attendance: formData.get('attendance'),
        guests: formData.get('guests'),
        message: formData.get('message')
    };
    
    // Show loading state
    const submitBtn = e.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate API call (replace with actual endpoint)
    setTimeout(() => {
        // Success simulation
        showMessage('Terima kasih! Konfirmasi Anda telah diterima.', 'success');
        e.target.reset();
        
        // Send WhatsApp message
        const waMessage = `Halo! Konfirmasi kehadiran dari ${rsvpData.name}:\n\nKehadiran: ${rsvpData.attendance}\nJumlah Tamu: ${rsvpData.guests}\nPesan: ${rsvpData.message}`;
        const waUrl = `https://wa.me/628123456789?text=${encodeURIComponent(waMessage)}`;
        window.open(waUrl, '_blank');
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Show Success/Error Messages
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    const form = document.getElementById('rsvpForm');
    form.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// E-wallet Functions
function openEwallet(type) {
    const phoneNumber = '628123456789'; // Replace with actual number
    let url = '';
    
    switch(type) {
        case 'gopay':
            url = `https://gojek.link/gopay/merchant/${phoneNumber}`;
            break;
        case 'ovo':
            url = `https://ovo.id/send/${phoneNumber}`;
            break;
        case 'dana':
            url = `https://link.dana.id/qr/${phoneNumber}`;
            break;
    }
    
    if (url) {
        window.open(url, '_blank');
    } else {
        showMessage('Link e-wallet tidak tersedia', 'error');
    }
}

// Copy to Clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showMessage('Nomor rekening berhasil disalin!', 'success');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showMessage('Nomor rekening berhasil disalin!', 'success');
    } catch (err) {
        showMessage('Gagal menyalin. Silakan salin manual.', 'error');
    }
    document.body.removeChild(textArea);
}

// Admin Panel Functions
function toggleAdmin() {
    adminPanel.classList.toggle('hidden');
}

function updateGuestName() {
    const newName = document.getElementById('adminNameInput').value.trim();
    if (newName) {
        guestNameElement.textContent = newName;
        document.getElementById('rsvpName').value = newName;
        
        // Update URL
        const url = new URL(window.location);
        url.searchParams.set('nama', newName);
        window.history.pushState({}, '', url);
        
        showMessage('Nama tamu berhasil diupdate!', 'success');
    }
}

function generateUrl() {
    const name = document.getElementById('adminNameInput').value.trim();
    if (name) {
        const currentUrl = window.location.origin + window.location.pathname;
        const personalUrl = `${currentUrl}?nama=${encodeURIComponent(name)}`;
        document.getElementById('generatedUrl').textContent = personalUrl;
    } else {
        showMessage('Masukkan nama terlebih dahulu!', 'error');
    }
}

function copyUrl() {
    const urlText = document.getElementById('generatedUrl').textContent;
    if (urlText && urlText !== '') {
        copyToClipboard(urlText);
    } else {
        showMessage('Generate URL terlebih dahulu!', 'error');
    }
}

// Scroll Animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);
    
    // Add scroll reveal class to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('scroll-reveal');
        observer.observe(section);
    });
}

// Countdown Timer (Optional Feature)
function startCountdown() {
    const weddingDate = new Date('2025-03-15T08:00:00').getTime();
    
    const countdownTimer = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;
        
        if (distance < 0) {
            clearInterval(countdownTimer);
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update countdown display if element exists
        const countdownElement = document.getElementById('countdown');
        if (countdownElement) {
            countdownElement.innerHTML = `
                <div class="countdown-item">
                    <span class="countdown-number">${days}</span>
                    <span class="countdown-label">Hari</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${hours}</span>
                    <span class="countdown-label">Jam</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${minutes}</span>
                    <span class="countdown-label">Menit</span>
                </div>
                <div class="countdown-item">
                    <span class="countdown-number">${seconds}</span>
                    <span class="countdown-label">Detik</span>
                </div>
            `;
        }
    }, 1000);
}

// Lazy Loading for Images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Smooth Scrolling for Navigation Links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Share Function
function shareInvitation() {
    if (navigator.share) {
        navigator.share({
            title: 'Undangan Pernikahan Andi & Sari',
            text: 'Kami mengundang Anda untuk hadir di pernikahan kami',
            url: window.location.href
        });
    } else {
        copyToClipboard(window.location.href);
    }
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
    // Optionally show user-friendly error message
});

// Handle offline/online status
window.addEventListener('online', () => {
    showMessage('Koneksi internet tersambung kembali', 'success');
});

window.addEventListener('offline', () => {
    showMessage('Koneksi internet terputus', 'error');
});

// Preload critical resources
function preloadResources() {
    const criticalImages = [
        'assets/images/couple-photo.jpg',
        'assets/images/groom.jpg',
        'assets/images/bride.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize preloading
preloadResources();

// Service Worker Registration (for PWA functionality)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(() => console.log('SW registered'))
            .catch(() => console.log('SW registration failed'));
    });
}