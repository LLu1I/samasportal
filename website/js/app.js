// Shared JavaScript functions for SAMAS PORTAL

// Initialize demo data if not exists
function initializeDemoData() {
    // Create demo users if none exist
    if (!localStorage.getItem('users')) {
        const demoUsers = [
            {
                id: 1,
                firstname: 'Admin',
                lastname: 'User',
                username: 'admin',
                password: 'admin123'
            }
        ];
        localStorage.setItem('users', JSON.stringify(demoUsers));
    }
    
    // Initialize empty students array if not exists
    if (!localStorage.getItem('students')) {
        localStorage.setItem('students', JSON.stringify([]));
    }
}

// Call initialization when page loads
document.addEventListener('DOMContentLoaded', initializeDemoData);
