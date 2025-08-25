// Terminal animation
class TerminalAnimation {
    constructor() {
        this.terminalText = document.getElementById('terminal-text');
        this.currentText = '';
        this.animationComplete = false;
        
        this.lines = [
            { text: "$ ", delay: 500 },
            { text: "create-game Make a space shooter with neon graphics", delay: 100, finalDelay: 800 },
            { text: "\n✨ Generating game assets...", delay: 50, finalDelay: 500 },
            { text: "\nCreating game logic...", delay: 50, finalDelay: 500 },
            { text: "\nOptimizing for web...", delay: 50, finalDelay: 700 },
            { text: "\n🎮 Game ready! Play now or customize further.", delay: 50, finalDelay: 0 }
        ];
        
        this.currentLineIndex = 0;
        this.currentCharIndex = 0;
        
        this.init();
    }
    
    init() {
        console.log('Terminal animation starting...');
        // Clear initial content
        if (this.terminalText) {
            this.terminalText.innerHTML = '<span class="cursor" id="cursor"></span>';
        }
        
        // Start animation after a delay
        setTimeout(() => {
            this.typeNextChar();
        }, 1000);
    }
    
    typeNextChar() {
        if (!this.terminalText) {
            console.error('Terminal text element not found');
            return;
        }
        
        if (this.currentLineIndex >= this.lines.length) {
            this.animationComplete = true;
            console.log('Terminal animation completed');
            return;
        }
        
        const currentLine = this.lines[this.currentLineIndex];
        
        if (this.currentCharIndex < currentLine.text.length) {
            this.currentText += currentLine.text[this.currentCharIndex];
            this.terminalText.innerHTML = this.currentText + '<span class="cursor" id="cursor"></span>';
            this.currentCharIndex++;
            
            setTimeout(() => this.typeNextChar(), currentLine.delay || 50);
        } else {
            this.currentLineIndex++;
            this.currentCharIndex = 0;
            setTimeout(() => this.typeNextChar(), currentLine.finalDelay || 0);
        }
    }
}

// Toast notification system
class Toast {
    constructor() {
        this.toastElement = document.getElementById('toast');
        this.titleElement = document.getElementById('toast-title');
        this.descriptionElement = document.getElementById('toast-description');
    }
    
    show(title, description = '', type = 'success') {
        this.titleElement.textContent = title;
        this.descriptionElement.textContent = description;
        
        // Reset classes
        this.toastElement.className = 'toast';
        
        // Add type class
        if (type === 'error') {
            this.toastElement.classList.add('error');
        } else {
            this.toastElement.classList.add('success');
        }
        
        // Show toast
        this.toastElement.classList.remove('hidden');
        setTimeout(() => {
            this.toastElement.classList.add('show');
        }, 10);
        
        // Hide after 3 seconds
        setTimeout(() => {
            this.hide();
        }, 3000);
    }
    
    hide() {
        this.toastElement.classList.remove('show');
        setTimeout(() => {
            this.toastElement.classList.add('hidden');
        }, 300);
    }
}

// Email form functionality
class EmailForm {
    constructor() {
        this.form = document.getElementById('waitlist-form');
        this.emailInput = document.getElementById('email-input');
        this.submitBtn = document.getElementById('submit-btn');
        this.toast = new Toast();
        this.isSubmitting = false;
        
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const email = this.emailInput.value.trim();
        
        if (!email) {
            this.toast.show("Please enter your email", "", "error");
            return;
        }
        
        if (!this.isValidEmail(email)) {
            this.toast.show("Please enter a valid email", "", "error");
            return;
        }
        
        this.isSubmitting = true;
        this.submitBtn.disabled = true;
        this.submitBtn.innerHTML = '<span>Joining...</span>';
        
        // Simulate submission
        setTimeout(() => {
            this.toast.show("Success!", "You've been added to the waitlist.");
            this.emailInput.value = '';
            this.isSubmitting = false;
            this.submitBtn.disabled = false;
            this.submitBtn.innerHTML = `
                <span>Join the Waitlist</span>
                <svg class="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            `;
            
            // Redirect to create-game page
            setTimeout(() => {
                window.location.href = 'create-game.html';
            }, 1500);
        }, 1500);
    }
    
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Page initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing page...');
    
    // Initialize animations
    const header = document.getElementById('header');
    const hero = document.getElementById('hero');
    const emailForm = document.getElementById('email-form');
    const featureCards = document.querySelectorAll('.feature-card');
    const terminal = document.getElementById('terminal');
    
    console.log('Found elements:', {
        header: !!header,
        hero: !!hero,
        emailForm: !!emailForm,
        featureCards: featureCards.length,
        terminal: !!terminal
    });
    
    // Start fade-in animations
    setTimeout(() => {
        if (header) {
            header.style.opacity = '1';
            console.log('Header faded in');
        }
    }, 100);
    
    setTimeout(() => {
        if (hero) {
            hero.style.opacity = '1';
            console.log('Hero faded in');
        }
    }, 200);
    
    setTimeout(() => {
        if (emailForm) {
            emailForm.style.opacity = '1';
            console.log('Email form faded in');
        }
    }, 400);
    
    // Animate feature cards
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            console.log(`Feature card ${index + 1} faded in`);
        }, 500 + (index * 200));
    });
    
    // Initialize terminal animation
    if (terminal) {
        setTimeout(() => {
            terminal.style.opacity = '1';
            console.log('Terminal faded in, starting animation...');
            new TerminalAnimation();
        }, 300);
    } else {
        console.error('Terminal element not found!');
    }
    
    // Initialize email form
    const waitlistForm = document.getElementById('waitlist-form');
    if (waitlistForm) {
        new EmailForm();
        console.log('Email form initialized');
    }
});

// Global functions for navigation
window.goBack = function() {
    window.location.href = 'home.html';
};

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add some hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});