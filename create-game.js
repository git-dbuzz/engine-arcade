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

// Game creation functionality
let selectedCategory = null;
let isCreating = false;
const toast = new Toast();

// Navigation
function goBack() {
    console.log('Going back to home.html');
    window.location.href = 'home.html';
}

// Category selection
function selectCategory(categoryId) {
    // Remove selection from all buttons
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selection to clicked button
    const selectedBtn = document.querySelector(`[data-category="${categoryId}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('selected');
        selectedCategory = categoryId;
    }
}

// Game creation
function createGame() {
    const gameIdea = document.getElementById('game-idea').value.trim();
    const createBtn = document.getElementById('create-btn');
    const createBtnText = document.getElementById('create-btn-text');
    
    if (!gameIdea) {
        toast.show("Please describe your game idea", "", "error");
        return;
    }
    
    if (isCreating) {
        return;
    }
    
    isCreating = true;
    createBtn.disabled = true;
    createBtnText.textContent = "Creating...";
    
    // Simulate game creation process
    setTimeout(() => {
        toast.show("Success!", "Your game is being generated.");
        
        // Reset form
        document.getElementById('game-idea').value = '';
        selectedCategory = null;
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            btn.classList.remove('selected');
        });
        
        isCreating = false;
        createBtn.disabled = false;
        createBtnText.textContent = "Create";
        
        // In a real app, this would redirect to a game workspace
        setTimeout(() => {
            toast.show("Game Generated!", "Your game would appear in the workspace.");
        }, 2000);
        
    }, 1500);
}

// Page initialization
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth hover effects to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            if (!this.disabled) {
                this.style.transform = 'scale(1.02)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
    
    // Auto-resize textarea
    const textarea = document.getElementById('game-idea');
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.max(96, this.scrollHeight) + 'px'; // min-height: 6rem (96px)
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter to create game
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            createGame();
        }
        
        // Escape to go back
        if (e.key === 'Escape') {
            goBack();
        }
    });
    
    // Focus on textarea when page loads
    setTimeout(() => {
        textarea.focus();
    }, 500);
});