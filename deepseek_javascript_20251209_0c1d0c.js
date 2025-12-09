// Simulacija baze korisnika
let users = JSON.parse(localStorage.getItem('school_users')) || [
    {
        id: 1,
        name: "Admin",
        email: "admin@skola.ba",
        password: "admin123",
        role: "admin"
    },
    {
        id: 2,
        name: "Autor Test",
        email: "autor@skola.ba",
        password: "autor123",
        role: "author"
    },
    {
        id: 3,
        name: "Korisnik Test",
        email: "korisnik@skola.ba",
        password: "korisnik123",
        role: "user"
    }
];

// Simulacija baze članaka
let articles = JSON.parse(localStorage.getItem('school_articles')) || [
    {
        id: 1,
        title: "Dobrodošlica u novu školsku godinu",
        excerpt: "Svečano otvaranje školske godine 2023/2024 održano je u petak, 1. septembra.",
        content: "Detaljan sadržaj članka o otvaranju školske godine. Direktor škole je poželio dobrodošlicu svim učenicima i nastavnicima. Ove godine imamo 850 upisanih učenika i 45 nastavnika.",
        author: "Admin",
        date: "2023-09-01",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        title: "Takmičenje iz matematike",
        excerpt: "Naši učenici osvojili prvo mjesto na regionalnom takmičenju iz matematike.",
        content: "Tim naše škole sastavljen od učenika 4. razreda osvojio je prvo mjesto na regionalnom takmičenju. Čestitamo mentoru i učenicima na izvanrednom uspjehu.",
        author: "Autor Test",
        date: "2023-08-25",
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        title: "Novi laboratorijski pribor",
        excerpt: "Zahvaljujući donaciji, škola je nabavila novi laboratorijski pribor za časove hemije.",
        content: "Zahvaljujući donaciji lokalne firme, naša škola je nabavila novi, moderni laboratorijski pribor. Ovo će znatno unaprijediti praktičnu nastavu iz hemije i fizike.",
        author: "Admin",
        date: "2023-08-18",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// Čuvanje podataka u localStorage
function saveUsers() {
    localStorage.setItem('school_users', JSON.stringify(users));
}

function saveArticles() {
    localStorage.setItem('school_articles', JSON.stringify(articles));
}

// Provera da li je korisnik prijavljen
function isLoggedIn() {
    return localStorage.getItem('school_current_user') !== null;
}

// Dobijanje trenutnog korisnika
function getCurrentUser() {
    const userData = localStorage.getItem('school_current_user');
    return userData ? JSON.parse(userData) : null;
}

// Prikaz informacija o korisniku
function displayUserInfo() {
    const user = getCurrentUser();
    const userDisplay = document.getElementById('userDisplay');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginBtn = document.querySelector('.btn-login');
    const registerBtn = document.querySelector('.btn-register');
    
    if (user) {
        if (userDisplay) {
            userDisplay.textContent = `${user.name} (${user.role})`;
        }
        
        if (logoutBtn) {
            logoutBtn.style.display = 'inline-block';
        }
        
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
    } else {
        if (userDisplay) {
            userDisplay.textContent = 'Gost';
        }
        
        if (logoutBtn) {
            logoutBtn.style.display = 'none';
        }
        
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (registerBtn) registerBtn.style.display = 'inline-block';
    }
}

// Logout funkcija
function logout() {
    localStorage.removeItem('school_current_user');
    displayUserInfo();
    window.location.href = 'index.html';
}

// Login funkcija
function login(email, password) {
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Uklanjamo lozinku prije čuvanja u localStorage
        const { password, ...userWithoutPassword } = user;
        localStorage.setItem('school_current_user', JSON.stringify(userWithoutPassword));
        displayUserInfo();
        
        // Preusmjeravanje na odgovarajuću stranicu
        if (user.role === 'admin') {
            window.location.href = 'admin.html';
        } else if (user.role === 'author') {
            window.location.href = 'author.html';
        } else {
            window.location.href = 'index.html';
        }
        
        return true;
    } else {
        return false;
    }
}

// Registracija funkcija
function register(name, email, password) {
    // Provjera da li korisnik već postoji
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        return { success: false, message: 'Korisnik sa ovim email-om već postoji.' };
    }
    
    // Kreiranje novog korisnika
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        password,
        role: 'user' // Podrazumijevana uloga je običan korisnik
    };
    
    users.push(newUser);
    saveUsers();
    
    // Automatska prijava nakon registracije
    const { password: pwd, ...userWithoutPassword } = newUser;
    localStorage.setItem('school_current_user', JSON.stringify(userWithoutPassword));
    displayUserInfo();
    
    return { success: true, message: 'Registracija uspješna!' };
}

// Provjera pristupa za određene stranice
function checkAccess(allowedRoles) {
    const user = getCurrentUser();
    
    if (!user || !allowedRoles.includes(user.role)) {
        window.location.href = 'index.html';
        return false;
    }
    
    return true;
}

// Inicijalizacija kada se stranica učita
document.addEventListener('DOMContentLoaded', function() {
    displayUserInfo();
    
    // Logout dugme
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    // Login forma
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (login(email, password)) {
                alert('Prijava uspješna!');
            } else {
                alert('Pogrešni podaci za prijavu. Pokušajte ponovo.');
            }
        });
    }
    
    // Registracija forma
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Lozinke se ne podudaraju!');
                return;
            }
            
            const result = register(name, email, password);
            alert(result.message);
            
            if (result.success) {
                window.location.href = 'index.html';
            }
        });
    }
});

// Izvoz funkcija za korištenje u drugim fajlovima
window.authModule = {
    users,
    articles,
    saveUsers,
    saveArticles,
    getCurrentUser,
    isLoggedIn,
    login,
    logout,
    register,
    checkAccess
};