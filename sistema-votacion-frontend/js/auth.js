// js/auth.js - Para login.html
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true
    });

    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const alertDiv = document.getElementById('alerta');
    const alertMessage = document.getElementById('alertMessage');

    // Convert username to lowercase
    if (usernameInput) {
        usernameInput.addEventListener('input', function () {
            this.value = this.value.toLowerCase();
        });
    }

    // Handle form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = usernameInput.value.trim();
            const password = passwordInput.value.trim();
            
            if (!username || !password) {
                showAlert('Por favor, completa todos los campos', 'warning');
                return;
            }

            // Simulate login validation
            const validUsers = {
                'admin': { password: 'admin', role: 'admin' },
                'votante': { password: '123', role: 'votante' },
                'candidato': { password: '123', role: 'candidato' },
                'administrativo': { password: '123', role: 'administrativo' }
            };

            if (validUsers[username] && validUsers[username].password === password) {
                // Store user data in localStorage
                const userData = {
                    username: username,
                    role: validUsers[username].role,
                    loginTime: new Date().toISOString()
                };
                
                localStorage.setItem('currentUser', JSON.stringify(userData));
                
                // Show success message
                showAlert('¡Iniciando sesión...', 'success');
                
                // Redirect to dashboard after short delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showAlert('Usuario o contraseña incorrectos', 'danger');
            }
        });
    }

    function showAlert(message, type = 'warning') {
        if (alertDiv && alertMessage) {
            alertMessage.textContent = message;
            alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
            alertDiv.classList.remove('d-none');
            
            // Auto-hide after 3 seconds
            setTimeout(() => {
                alertDiv.classList.add('fade-out');
                setTimeout(() => {
                    alertDiv.classList.add('d-none');
                    alertDiv.classList.remove('fade-out');
                }, 500);
            }, 3000);
        }
    }
});