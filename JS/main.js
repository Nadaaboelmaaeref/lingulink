document.addEventListener("DOMContentLoaded", () => {
   
    const menuBtn = document.querySelector("#menu-btn");
    const navbar = document.querySelector(".header .header-flex .navbar");

    if (menuBtn && navbar) {
        menuBtn.onclick = () => {
            const isOpen = navbar.classList.toggle('active');
            if (isOpen) {
                menuBtn.classList.replace("fa-bars", "fa-times");
            } else {
                menuBtn.classList.replace("fa-times", "fa-bars");
            }
        };

        window.addEventListener('scroll', () => {
            if (navbar.classList.contains("active")) {
                menuBtn.classList.replace("fa-times", "fa-bars");
                navbar.classList.remove("active");
            }
        });
    }

    
    const fileInput = document.querySelector("#file-input");
    const fileLabel = document.querySelector(".file-label"); 

    if (fileInput && fileLabel) {
        fileInput.onchange = () => {
            if (fileInput.files.length > 0) {
                const fileName = fileInput.files[0].name;
                fileLabel.innerHTML = `<i class="fas fa-check-circle" style="color: var(--secondary-color);"></i> ${fileName}`;
                fileLabel.style.borderColor = "var(--secondary-color)";
                fileLabel.style.color = "var(--secondary-color)";
            } else {
                fileLabel.innerHTML = `<i class="fas fa-cloud-upload-alt"></i> Choose File`;
                fileLabel.style.borderColor = "var(--text-muted)";
                fileLabel.style.color = "var(--text-dark)"; 
            }
            if (typeof AOS !== 'undefined') AOS.refresh();
        };
    }

    
    //(Testimonials Swipe Slider) 
    const wrapper = document.querySelector('.testimonials-wrapper');
    const slides = document.querySelectorAll('input[name="testimonial-slider"]');
    const dots = document.querySelectorAll('.dot-btn');
    
    if (wrapper && slides.length > 0) {
        let startX = 0;
        let endX = 0;
        const threshold = 50; 

        wrapper.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, { passive: true });

        wrapper.addEventListener('touchmove', (e) => {
            endX = e.touches[0].clientX;
        }, { passive: true });

        wrapper.addEventListener('touchend', () => {
            if (startX && endX && Math.abs(startX - endX) > threshold) {
                let currentIndex = Array.from(slides).findIndex(slide => slide.checked);

                if (startX > endX) {
                    if (currentIndex < slides.length - 1) {
                        slides[currentIndex + 1].checked = true;
                    }
                } else {
                    if (currentIndex > 0) {
                        slides[currentIndex - 1].checked = true;
                    }
                }
                setTimeout(() => { if (typeof AOS !== 'undefined') AOS.refresh(); }, 300);
            }
            startX = 0;
            endX = 0;
        });

        if (dots.length > 0) {
            dots.forEach((dot, index) => {
                dot.addEventListener('click', () => {
                    if (slides[index]) {
                        slides[index].checked = true;
                        setTimeout(() => { if (typeof AOS !== 'undefined') AOS.refresh(); }, 300);
                    }
                });
            });
        }
    }

    // (FAQ Assistant Accordion)
    const faqBoxes = document.querySelectorAll('.faq-box');

    if (faqBoxes.length > 0) {
        faqBoxes.forEach(box => {
            const label = box.querySelector('.faq-label');
            const answer = box.querySelector('.faq-answer');

            if (label && answer) {
                label.addEventListener('click', () => {
                    const isActive = box.classList.contains('active');

                    faqBoxes.forEach(otherBox => {
                        otherBox.classList.remove('active');
                        const otherAnswer = otherBox.querySelector('.faq-answer');
                        if (otherAnswer) otherAnswer.style.maxHeight = null;
                    });

                    if (!isActive) {
                        box.style.pointerEvents = 'none'; 

                        setTimeout(() => {
                            box.classList.add('active');
                            answer.style.maxHeight = answer.scrollHeight + 'px';
                            box.style.pointerEvents = 'auto';
                            
                            
                            setTimeout(() => { if (typeof AOS !== 'undefined') AOS.refresh(); }, 300);
                        }, 250); 
                    } else {
                        setTimeout(() => { if (typeof AOS !== 'undefined') AOS.refresh(); }, 300);
                    }
                });
            }
        });
    }

    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000, 
            once: false,    
            offset: 100 
        });

        setTimeout(() => {
            AOS.refresh();
        }, 1000);
    }
});
