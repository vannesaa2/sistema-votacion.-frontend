// js/dashboard.js - Para dashboard.html
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true
    });

    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        // Redirect to login if no user data
        window.location.href = 'login.html';
        return;
    }

    // Update UI with user data
    updateUserInterface(currentUser);
    generateDashboardContent(currentUser.role);
});

function updateUserInterface(user) {
    // Update username in navbar
    const usernameElement = document.getElementById('currentUsername');
    if (usernameElement) {
        usernameElement.textContent = user.username;
    }

    // Update role section
    const roleIcon = document.getElementById('roleIcon');
    const roleTitle = document.getElementById('roleTitle');
    const roleDescription = document.getElementById('roleDescription');
    const eleccionesCounter = document.getElementById('eleccionesCounter');

    if (roleIcon && roleTitle && roleDescription) {
        const roleInfo = getRoleInfo(user.role);
        roleIcon.innerHTML = roleInfo.icon;
        roleTitle.textContent = roleInfo.title;
        roleDescription.textContent = roleInfo.description;

        if (user.role === 'votante' && eleccionesCounter) {
            eleccionesCounter.style.display = 'block';
        }
    }
}

function getRoleInfo(role) {
    const roles = {
        'admin': {
            icon: '<i class="fas fa-user-shield"></i>',
            title: 'ADMINISTRADOR',
            description: 'Tienes acceso completo al sistema de gestión.'
        },
        'administrativo': {
            icon: '<i class="fas fa-tasks"></i>',
            title: 'ADMINISTRATIVO',
            description: 'Puedes gestionar procesos administrativos del sistema.'
        },
        'candidato': {
            icon: '<i class="fas fa-user-tie"></i>',
            title: 'CANDIDATO',
            description: 'Puedes gestionar tu perfil como candidato.'
        },
        'votante': {
            icon: '<i class="fas fa-vote-yea"></i>',
            title: 'VOTANTE',
            description: 'Puedes participar en las votaciones disponibles.'
        }
    };

    return roles[role] || roles['votante'];
}

function generateDashboardContent(role) {
    const contentContainer = document.getElementById('dashboardContent');
    if (!contentContainer) return;

    let content = '';

    switch(role) {
        case 'admin':
            content = `
                <h3 class="section-title">
                    <i class="fas fa-users-cog"></i>
                    Gestión de Usuarios
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Gestión de usuarios del sistema')" class="action-button">
                        <i class="fas fa-users-cog"></i>
                        Gestión de Usuarios
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Crear nuevo usuario')" class="action-button">
                        <i class="fas fa-user-plus"></i>
                        Crear Usuario
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-vote-yea"></i>
                    Gestión de Elecciones
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Crear nueva elección')" class="action-button">
                        <i class="fas fa-plus-circle"></i>
                        Nueva Elección
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver todas las elecciones')" class="action-button">
                        <i class="fas fa-list"></i>
                        Ver Elecciones
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-user-circle"></i>
                    Gestión de Cuenta
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar información de cuenta')" class="action-button">
                        <i class="fas fa-user-edit"></i>
                        Editar Cuenta
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar perfil personal')" class="action-button">
                        <i class="fas fa-id-card"></i>
                        Editar Perfil
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Cambiar contraseña')" class="action-button">
                        <i class="fas fa-key"></i>
                        Cambiar Contraseña
                    </a>
                </div>
            `;
            break;

        case 'administrativo':
            content = `
                <h3 class="section-title">
                    <i class="fas fa-user-circle"></i>
                    Gestión de Cuenta
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar información de cuenta')" class="action-button">
                        <i class="fas fa-user-edit"></i>
                        Editar Cuenta
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar perfil personal')" class="action-button">
                        <i class="fas fa-id-card"></i>
                        Editar Perfil
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Cambiar contraseña')" class="action-button">
                        <i class="fas fa-key"></i>
                        Cambiar Contraseña
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-chart-bar"></i>
                    Resultados
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver resultados en tiempo real')" class="action-button">
                        <i class="fas fa-chart-bar"></i>
                        Ver Resultados
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-vote-yea"></i>
                    Gestión de Elecciones
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver todas las elecciones')" class="action-button">
                        <i class="fas fa-list"></i>
                        Ver Elecciones
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Crear nueva elección')" class="action-button">
                        <i class="fas fa-plus-circle"></i>
                        Nueva Elección
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-users-cog"></i>
                    Gestión de Usuarios
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver todos los usuarios')" class="action-button">
                        <i class="fas fa-users"></i>
                        Ver Usuarios
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Crear nuevo usuario')" class="action-button">
                        <i class="fas fa-user-plus"></i>
                        Crear Usuario
                    </a>
                </div>
            `;
            break;

        case 'candidato':
            content = `
                <h3 class="section-title">
                    <i class="fas fa-user-circle"></i>
                    Gestión de Cuenta
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar información de cuenta')" class="action-button">
                        <i class="fas fa-user-edit"></i>
                        Editar Cuenta
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar perfil de candidato')" class="action-button">
                        <i class="fas fa-id-card"></i>
                        Editar Perfil
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Cambiar contraseña')" class="action-button">
                        <i class="fas fa-key"></i>
                        Cambiar Contraseña
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-chart-bar"></i>
                    Resultados
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver resultados de elecciones')" class="action-button">
                        <i class="fas fa-chart-bar"></i>
                        Ver Resultados
                    </a>
                </div>
            `;
            break;

        case 'votante':
        default:
            content = `
                <h3 class="section-title">
                    <i class="fas fa-user-circle"></i>
                    Gestión de Cuenta
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar información de cuenta')" class="action-button">
                        <i class="fas fa-user-edit"></i>
                        Editar Cuenta
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Editar perfil personal')" class="action-button">
                        <i class="fas fa-id-card"></i>
                        Editar Perfil
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Cambiar contraseña')" class="action-button">
                        <i class="fas fa-key"></i>
                        Cambiar Contraseña
                    </a>
                </div>

                <h3 class="section-title">
                    <i class="fas fa-vote-yea"></i>
                    Votaciones
                </h3>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver elecciones disponibles para votar')" class="action-button">
                        <i class="fas fa-vote-yea"></i>
                        Ver Elecciones
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver historial de votaciones')" class="action-button">
                        <i class="fas fa-history"></i>
                        Mis Votaciones
                    </a>
                </div>
                <div class="col-md-6 col-lg-4">
                    <a href="#" onclick="showAlert('Demo: Ver resultados de elecciones')" class="action-button">
                        <i class="fas fa-chart-bar"></i>
                        Ver Resultados
                    </a>
                </div>
            `;
            break;
    }

    contentContainer.innerHTML = content;
}

function showAlert(message) {
    const alertModal = new bootstrap.Modal(document.getElementById('alertModal'));
    document.getElementById('alertModalMessage').textContent = message;
    alertModal.show();
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}