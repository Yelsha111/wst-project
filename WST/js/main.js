/**
 * BAT CAVE CAFE - Main JavaScript
 * Handles navigation, animations, and general interactions
 */

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // Smooth scroll for anchor links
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
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Add loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// Utility function to show toast notifications
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#2ed573' : type === 'error' ? '#ff4757' : '#f39c4e'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}



// main.js
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("checkReservationForm");
    const resultCard = document.getElementById("reservationResult");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // prevent page reload

        const emailInput = document.getElementById("email").value.trim();
        const refInput = document.getElementById("reference").value.trim();

        // For now, let's mock some reservation data
        // Later, you can fetch this from PHP/Database via AJAX
        const mockReservations = [
            {
                reference_code: "ABC123",
                full_name: "Juan dela Cruz",
                email: "juan@studentmail.com",
                date: "2025-11-20",
                start_time: "6:00 PM",
                persons: 4,
                total_cost: 500,
                status: "Pending"
            },
            {
                reference_code: "XYZ789",
                full_name: "Maria Santos",
                email: "maria@studentmail.com",
                date: "2025-11-21",
                start_time: "7:00 PM",
                persons: 2,
                total_cost: 300,
                status: "Approved"
            },
            {
                reference_code: "LMN456",
                full_name: "Pedro Reyes",
                email: "pedro@studentmail.com",
                date: "2025-11-22",
                start_time: "5:00 PM",
                persons: 3,
                total_cost: 400,
                status: "Rejected"
            }
        ];

        // Find reservation matching email + reference
        const reservation = mockReservations.find(
            (r) => r.email.toLowerCase() === emailInput.toLowerCase() &&
                   r.reference_code.toUpperCase() === refInput.toUpperCase()
        );

        if (reservation) {
            // Show the card
            resultCard.style.display = "block";

            // Fill in the reservation info
            document.getElementById("statusChip").textContent = reservation.status;
            document.getElementById("statusChip").className = "status-chip " + reservation.status.toLowerCase();
            document.getElementById("refCode").textContent = reservation.reference_code;
            document.getElementById("fullName").textContent = reservation.full_name;
            document.getElementById("emailDisplay").textContent = reservation.email;
            document.getElementById("resDate").textContent = reservation.date;
            document.getElementById("startTime").textContent = reservation.start_time;
            document.getElementById("persons").textContent = reservation.persons;
            document.getElementById("totalCost").textContent = reservation.total_cost;

        } else {
            alert("No reservation found with that email and reference code.");
            resultCard.style.display = "none";
        }

        // Optional: reset form
        form.reset();
    });
});
