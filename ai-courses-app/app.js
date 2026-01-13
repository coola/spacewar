// ==========================================
// AI Kursy - E-commerce Application
// ==========================================

// Course Data
const coursesData = [
    {
        id: 1,
        title: "ChatGPT i Prompt Engineering",
        description: "Naucz się efektywnie korzystać z ChatGPT. Poznaj zaawansowane techniki prompt engineeringu i twórz skuteczne prompty.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
        price: 49.99,
        badge: "Bestseller",
        totalPoints: 50,
        lessons: [
            { id: 1, title: "Wprowadzenie do ChatGPT", points: 10, completed: false },
            { id: 2, title: "Podstawy Prompt Engineeringu", points: 10, completed: false },
            { id: 3, title: "Zaawansowane techniki promptów", points: 10, completed: false },
            { id: 4, title: "ChatGPT w praktyce biznesowej", points: 10, completed: false },
            { id: 5, title: "Projekt końcowy i certyfikat", points: 10, completed: false }
        ]
    },
    {
        id: 2,
        title: "Generowanie Obrazów AI",
        description: "Opanuj narzędzia do generowania obrazów: DALL-E, Midjourney i Stable Diffusion. Twórz profesjonalne grafiki AI.",
        image: "https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800&h=400&fit=crop",
        price: 49.99,
        badge: "Nowość",
        totalPoints: 50,
        lessons: [
            { id: 1, title: "Wprowadzenie do generowania obrazów AI", points: 10, completed: false },
            { id: 2, title: "DALL-E 3 - kompletny przewodnik", points: 10, completed: false },
            { id: 3, title: "Midjourney od podstaw do mistrzostwa", points: 10, completed: false },
            { id: 4, title: "Stable Diffusion i lokalne modele", points: 10, completed: false },
            { id: 5, title: "Tworzenie spójnego stylu wizualnego", points: 10, completed: false }
        ]
    },
    {
        id: 3,
        title: "Automatyzacja z AI Agentami",
        description: "Poznaj Claude, AutoGPT i inne AI agenty. Automatyzuj zadania i buduj własne rozwiązania oparte na AI.",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=400&fit=crop",
        price: 49.99,
        badge: "Zaawansowany",
        totalPoints: 50,
        lessons: [
            { id: 1, title: "Wprowadzenie do AI Agentów", points: 10, completed: false },
            { id: 2, title: "Claude - asystent nowej generacji", points: 10, completed: false },
            { id: 3, title: "AutoGPT i autonomiczne AI", points: 10, completed: false },
            { id: 4, title: "Budowanie własnych agentów", points: 10, completed: false },
            { id: 5, title: "Integracja AI w workflow", points: 10, completed: false }
        ]
    }
];

// Application State
let state = {
    cart: [],
    user: null,
    purchasedCourses: [],
    completedLessons: {}
};

// Load state from localStorage
function loadState() {
    const savedState = localStorage.getItem('aiCoursesState');
    if (savedState) {
        state = JSON.parse(savedState);
    }
}

// Save state to localStorage
function saveState() {
    localStorage.setItem('aiCoursesState', JSON.stringify(state));
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderCourses();
    updateCartUI();
    updateUserUI();
    setupEventListeners();
});

// ==========================================
// Course Rendering
// ==========================================

function renderCourses() {
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = coursesData.map(course => `
        <div class="course-card" data-course-id="${course.id}">
            <div class="course-image" style="background-image: url('${course.image}')">
                <span class="course-badge">${course.badge}</span>
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span class="course-lessons">📚 ${course.lessons.length} lekcji</span>
                    <span class="course-points">⭐ ${course.totalPoints} punktów</span>
                </div>
                <div class="course-footer">
                    <span class="course-price">${course.price.toFixed(2)} <span>PLN</span></span>
                    <div style="display: flex; gap: 10px;">
                        <button class="btn btn-outline btn-sm" onclick="showCourseDetail(${course.id})">Szczegóły</button>
                        ${state.purchasedCourses.includes(course.id)
                            ? '<button class="btn btn-secondary btn-sm" disabled>Zakupiono</button>'
                            : `<button class="btn btn-primary btn-sm" onclick="addToCart(${course.id})">Do koszyka</button>`
                        }
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ==========================================
// Course Detail
// ==========================================

function showCourseDetail(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    const isPurchased = state.purchasedCourses.includes(courseId);
    const completedLessons = state.completedLessons[courseId] || [];

    const courseDetail = document.getElementById('courseDetail');
    courseDetail.innerHTML = `
        <div class="course-detail-header">
            <div class="course-detail-image" style="background-image: url('${course.image}')"></div>
            <div class="course-detail-info">
                <h2>${course.title}</h2>
                <p>${course.description}</p>
                <div class="course-detail-meta">
                    <span>📚 ${course.lessons.length} lekcji</span>
                    <span>⭐ ${course.totalPoints} punktów</span>
                    <span>💰 ${course.price.toFixed(2)} PLN</span>
                </div>
            </div>
        </div>

        <div class="lessons-list">
            <h3>Program kursu</h3>
            ${course.lessons.map((lesson, index) => {
                const isCompleted = completedLessons.includes(lesson.id);
                return `
                    <div class="lesson-item ${isCompleted ? 'lesson-completed' : ''}">
                        <div class="lesson-info">
                            <span class="lesson-number">${isCompleted ? '✓' : index + 1}</span>
                            <span class="lesson-title">${lesson.title}</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <span class="lesson-points">+${lesson.points} pkt</span>
                            ${isPurchased && !isCompleted
                                ? `<button class="btn btn-sm btn-secondary" onclick="completeLesson(${courseId}, ${lesson.id})">Ukończ</button>`
                                : isPurchased && isCompleted
                                    ? '<span class="lesson-status">✅</span>'
                                    : '<span class="lesson-status">🔒</span>'
                            }
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <div class="course-detail-actions">
            ${isPurchased
                ? `<button class="btn btn-pdf" onclick="downloadPDF(${courseId})">📄 Pobierz PDF</button>`
                : `<button class="btn btn-primary" onclick="addToCart(${courseId}); closeModal('courseModal');">Dodaj do koszyka</button>`
            }
            <button class="btn btn-outline" onclick="closeModal('courseModal')">Zamknij</button>
        </div>
    `;

    openModal('courseModal');
}

function completeLesson(courseId, lessonId) {
    if (!state.user) {
        showToast('Zaloguj się, aby zdobywać punkty!', 'error');
        return;
    }

    if (!state.completedLessons[courseId]) {
        state.completedLessons[courseId] = [];
    }

    if (!state.completedLessons[courseId].includes(lessonId)) {
        state.completedLessons[courseId].push(lessonId);

        const course = coursesData.find(c => c.id === courseId);
        const lesson = course.lessons.find(l => l.id === lessonId);

        state.user.points = (state.user.points || 0) + lesson.points;

        saveState();
        updateUserUI();
        showCourseDetail(courseId);
        showToast(`+${lesson.points} punktów! Lekcja ukończona.`, 'success');
    }
}

// ==========================================
// PDF Generation
// ==========================================

function downloadPDF(courseId) {
    const course = coursesData.find(c => c.id === courseId);
    if (!course) return;

    // Create PDF content
    const pdfContent = `
%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792]
/Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length 800 >>
stream
BT
/F1 24 Tf
50 700 Td
(${course.title}) Tj
/F1 12 Tf
0 -40 Td
(Podsumowanie kursu AI) Tj
0 -30 Td
(================================) Tj
0 -30 Td
(Opis: ${course.description.substring(0, 60)}...) Tj
0 -25 Td
(Liczba lekcji: ${course.lessons.length}) Tj
0 -25 Td
(Punkty do zdobycia: ${course.totalPoints}) Tj
0 -35 Td
(Program kursu:) Tj
0 -25 Td
(1. ${course.lessons[0].title}) Tj
0 -20 Td
(2. ${course.lessons[1].title}) Tj
0 -20 Td
(3. ${course.lessons[2].title}) Tj
0 -20 Td
(4. ${course.lessons[3].title}) Tj
0 -20 Td
(5. ${course.lessons[4].title}) Tj
0 -40 Td
(================================) Tj
0 -25 Td
(Cena: ${course.price.toFixed(2)} PLN) Tj
0 -30 Td
(www.aikursy.pl) Tj
ET
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f
0000000009 00000 n
0000000058 00000 n
0000000115 00000 n
0000000266 00000 n
0000001118 00000 n
trailer
<< /Size 6 /Root 1 0 R >>
startxref
1195
%%EOF
    `.trim();

    // Create a more user-friendly text-based summary instead
    const textContent = `
╔══════════════════════════════════════════════════════════════╗
║                    AI KURSY - PODSUMOWANIE                   ║
╚══════════════════════════════════════════════════════════════╝

📚 KURS: ${course.title}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 OPIS:
${course.description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📖 PROGRAM KURSU (${course.lessons.length} lekcji):

${course.lessons.map((lesson, i) => `   ${i + 1}. ${lesson.title}
      ⭐ Punkty: +${lesson.points} pkt`).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 STATYSTYKI:
   • Liczba lekcji: ${course.lessons.length}
   • Punkty do zdobycia: ${course.totalPoints}
   • Cena kursu: ${course.price.toFixed(2)} PLN

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🏷️ Oznaczenie: ${course.badge}

╔══════════════════════════════════════════════════════════════╗
║              Dziękujemy za zakup kursu!                      ║
║                    www.aikursy.pl                            ║
╚══════════════════════════════════════════════════════════════╝
    `.trim();

    // Create and download the file
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.title.replace(/\s+/g, '_')}_podsumowanie.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('Pobrano podsumowanie kursu!', 'success');
}

// ==========================================
// Shopping Cart
// ==========================================

function addToCart(courseId) {
    if (state.purchasedCourses.includes(courseId)) {
        showToast('Ten kurs został już zakupiony!', 'error');
        return;
    }

    if (state.cart.includes(courseId)) {
        showToast('Ten kurs jest już w koszyku!', 'error');
        return;
    }

    state.cart.push(courseId);
    saveState();
    updateCartUI();
    showToast('Dodano do koszyka!', 'success');
}

function removeFromCart(courseId) {
    state.cart = state.cart.filter(id => id !== courseId);
    saveState();
    updateCartUI();
    renderCartModal();
}

function updateCartUI() {
    document.getElementById('cartCount').textContent = state.cart.length;
}

function renderCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartSummary = document.getElementById('cartSummary');
    const cartTotal = document.getElementById('cartTotal');

    if (state.cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        cartSummary.style.display = 'none';
        return;
    }

    cartItems.style.display = 'block';
    cartEmpty.style.display = 'none';
    cartSummary.style.display = 'block';

    let total = 0;
    cartItems.innerHTML = state.cart.map(courseId => {
        const course = coursesData.find(c => c.id === courseId);
        total += course.price;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-image" style="background-image: url('${course.image}')"></div>
                    <div>
                        <div class="cart-item-title">${course.title}</div>
                        <div class="cart-item-price">${course.price.toFixed(2)} PLN</div>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${course.id})">🗑️</button>
            </div>
        `;
    }).join('');

    cartTotal.textContent = `${total.toFixed(2)} PLN`;
}

function checkout() {
    if (!state.user) {
        closeModal('cartModal');
        openModal('loginModal');
        showToast('Zaloguj się, aby dokonać zakupu', 'error');
        return;
    }

    if (state.cart.length === 0) {
        showToast('Koszyk jest pusty!', 'error');
        return;
    }

    // Process purchase
    state.purchasedCourses = [...state.purchasedCourses, ...state.cart];
    state.cart = [];
    saveState();

    closeModal('cartModal');
    openModal('successModal');
    updateCartUI();
    renderCourses();
}

// ==========================================
// User Authentication
// ==========================================

function login(email, password) {
    // Simulate login (in real app, this would be an API call)
    const users = JSON.parse(localStorage.getItem('aiCoursesUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        state.user = user;
        // Merge any existing purchase history
        state.purchasedCourses = [...new Set([...state.purchasedCourses, ...(user.purchasedCourses || [])])];
        state.completedLessons = { ...state.completedLessons, ...(user.completedLessons || {}) };
        saveState();
        updateUserUI();
        closeModal('loginModal');
        showToast(`Witaj, ${user.name}!`, 'success');
        renderCourses();
        return true;
    }

    showToast('Nieprawidłowy email lub hasło', 'error');
    return false;
}

function register(name, email, password) {
    const users = JSON.parse(localStorage.getItem('aiCoursesUsers') || '[]');

    if (users.find(u => u.email === email)) {
        showToast('Ten email jest już zarejestrowany', 'error');
        return false;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        points: 0,
        purchasedCourses: [],
        completedLessons: {}
    };

    users.push(newUser);
    localStorage.setItem('aiCoursesUsers', JSON.stringify(users));

    state.user = newUser;
    saveState();
    updateUserUI();
    closeModal('registerModal');
    showToast(`Witaj, ${name}! Konto zostało utworzone.`, 'success');
    return true;
}

function logout() {
    // Save user progress before logout
    if (state.user) {
        const users = JSON.parse(localStorage.getItem('aiCoursesUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === state.user.id);
        if (userIndex !== -1) {
            users[userIndex] = {
                ...users[userIndex],
                points: state.user.points,
                purchasedCourses: state.purchasedCourses,
                completedLessons: state.completedLessons
            };
            localStorage.setItem('aiCoursesUsers', JSON.stringify(users));
        }
    }

    state.user = null;
    saveState();
    updateUserUI();
    showToast('Wylogowano pomyślnie', 'success');
}

function updateUserUI() {
    const userSection = document.getElementById('userSection');
    const userLogged = document.getElementById('userLogged');
    const userPoints = document.getElementById('userPoints');
    const userName = document.getElementById('userName');

    if (state.user) {
        userSection.style.display = 'none';
        userLogged.style.display = 'flex';
        userPoints.textContent = `${state.user.points || 0} pkt`;
        userName.textContent = state.user.name;
    } else {
        userSection.style.display = 'flex';
        userLogged.style.display = 'none';
    }
}

// ==========================================
// Modal Management
// ==========================================

function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// ==========================================
// Toast Notifications
// ==========================================

function showToast(message, type = 'info') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// ==========================================
// Event Listeners
// ==========================================

function setupEventListeners() {
    // Login button
    document.getElementById('loginBtn').addEventListener('click', () => {
        openModal('loginModal');
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Cart button
    document.getElementById('cartBtn').addEventListener('click', (e) => {
        e.preventDefault();
        renderCartModal();
        openModal('cartModal');
    });

    // Checkout button
    document.getElementById('checkoutBtn').addEventListener('click', checkout);

    // Close modals
    document.getElementById('closeLoginModal').addEventListener('click', () => closeModal('loginModal'));
    document.getElementById('closeRegisterModal').addEventListener('click', () => closeModal('registerModal'));
    document.getElementById('closeCartModal').addEventListener('click', () => closeModal('cartModal'));
    document.getElementById('closeCourseModal').addEventListener('click', () => closeModal('courseModal'));
    document.getElementById('closeSuccessModal').addEventListener('click', () => closeModal('successModal'));

    // Switch between login and register
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('loginModal');
        openModal('registerModal');
    });

    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        closeModal('registerModal');
        openModal('loginModal');
    });

    // Login form
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        login(email, password);
    });

    // Register form
    document.getElementById('registerForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        register(name, email, password);
    });

    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}
