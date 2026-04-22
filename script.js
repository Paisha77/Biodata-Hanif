document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navigasi Aktif Saat Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a, .contact-btn');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });

    // --- 2. Animasi Bilah Kemajuan Keahlian (Skills Bars) ---
    // (Opsional, bilah akan mengisi saat bagian terlihat)
    const skillsSection = document.querySelector('#skills');
    const progressFills = document.querySelectorAll('.progress-bar-fill');
    
    let animated = false; // Flag agar animasi hanya berjalan sekali

    function animateSkills() {
        if (!animated) {
            progressFills.forEach(fill => {
                const targetWidth = fill.style.width; // Ambil lebar dari inline style di HTML
                fill.style.width = '0%'; // Reset ke 0
                
                // Gunakan setTimeout untuk memicu transisi CSS
                setTimeout(() => {
                    fill.style.width = targetWidth; 
                }, 100);
            });
            animated = true;
        }
    }

    // Menggunakan Intersection Observer untuk mendeteksi saat bagian terlihat
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateSkills();
        }
    }, { threshold: 0.5 }); // Pemicu saat 50% bagian terlihat

    if (skillsSection) {
        observer.observe(skillsSection);
    }

   
});