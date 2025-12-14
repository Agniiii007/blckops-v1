document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. CONTACT FORM & MODAL LOGIC ---
    const modal = document.getElementById("contactModal");
    const triggers = document.querySelectorAll(".trigger-modal");
    const closeBtn = document.querySelector(".close-btn");
    const form = document.getElementById('leadForm');
    const statusTxt = document.getElementById('formStatus');

    // Open Modal
    triggers.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault(); // Prevent default anchor jump
            modal.style.display = "block";
        });
    });

    // Close Modal
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // Close if clicking outside
    window.addEventListener("click", (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });

    // --- 2. GOOGLE SHEETS SUBMISSION ---
    // !!! IMPORTANT: Replace the URL below with your Google Apps Script Web App URL !!!
    const scriptURL = 'PASTE_YOUR_GOOGLE_SCRIPT_URL_HERE';

    form.addEventListener('submit', e => {
        e.preventDefault();
        
        if (scriptURL.includes('PASTE_YOUR')) {
            alert("Please update the scriptURL in script.js with your Google Web App Link!");
            return;
        }

        statusTxt.innerText = "Encrypting & Sending...";
        statusTxt.style.color = "#aaa";
        
        fetch(scriptURL, { method: 'POST', body: new FormData(form)})
            .then(response => {
                statusTxt.innerText = "Transmission Complete.";
                statusTxt.style.color = "#00ff00"; // Hacker green
                setTimeout(() => {
                    form.reset();
                    modal.style.display = "none";
                    statusTxt.innerText = "";
                }, 2000);
            })
            .catch(error => {
                statusTxt.innerText = "Transmission Failed.";
                statusTxt.style.color = "red";
                console.error('Error!', error.message);
            });
    });

    // --- 3. CUSTOM CURSOR MOVEMENT ---
    const cursor = document.querySelector('.cursor');
    
    // Only activate custom cursor on non-touch devices
    if (matchMedia('(pointer:fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
        
        // Add hover effect to links/buttons
        const hoverables = document.querySelectorAll('a, button, .card, .split-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    } else {
        cursor.style.display = 'none'; // Hide on mobile
    }

    // --- 4. NUMBER COUNTER ANIMATION ---
    const statsSection = document.querySelector('.stats');
    const counters = document.querySelectorAll('.counter');
    let started = false; // Ensure animation only runs once

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 2000; // Total duration in ms
            const increment = target / (speed / 16); // 60fps
            
            let count = 0;
            const updateCount = () => {
                if (count < target) {
                    count += increment;
                    counter.innerText = Math.ceil(count);
                    requestAnimationFrame(updateCount);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    const observer = new IntersectionObserver((entries) => { 
        if(entries[0].isIntersecting && !started){
            startCounters();
            started = true;
        }
    }, { threshold: 0.5 });
    
    if(statsSection) {
        observer.observe(statsSection);
    }

    // --- 5. SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});