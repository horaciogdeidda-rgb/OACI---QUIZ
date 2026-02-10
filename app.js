/**
 * OACI Annexes Quiz App
 * Aplicación de cuestionarios para los 19 Anexos OACI
 */

// Estado global de la aplicación
const AppState = {
    currentScreen: 'home', // home, quiz, results
    currentAnnex: null,
    currentQuestionIndex: 0,
    shuffledQuestions: [], // Preguntas mezcladas para la sesión
    answers: [],
    score: 0,
    user: {
        firstName: '',
        lastName: ''
    },
    selectedAnnexForQuiz: null,
    isPaid: false, // Control de pago para certificados
    language: 'es' // Idioma por defecto
};

// ============================================
// Inicialización
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Cargar datos del usuario si existen
    loadUserData();
    // Cargar idioma guardado
    initLanguage();
    // La pantalla de intro se muestra primero
    // El renderizado de la app se hace cuando el usuario presiona "Comenzar"
});

function initLanguage() {
    const savedLang = localStorage.getItem('oaciLang');
    if (savedLang) {
        setLanguage(savedLang, false);
    } else {
        updateUILanguage(); // Aplicar idioma por defecto (es)
    }
}

function setLanguage(lang, updateUI = true) {
    AppState.language = lang;
    localStorage.setItem('oaciLang', lang);

    // Actualizar clases de botones
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick')?.includes(`'${lang}'`)) {
            btn.classList.add('active');
        }
    });

    // Manejar RTL para árabe
    if (lang === 'ar') {
        document.documentElement.dir = 'rtl';
        document.body.classList.add('rtl');
    } else {
        document.documentElement.dir = 'ltr';
        document.body.classList.remove('rtl');
    }

    if (updateUI) {
        updateUILanguage();
        // Si ya estamos dentro de la app, re-renderizar la pantalla actual
        const introScreen = document.getElementById('intro-screen');
        if (introScreen.style.display === 'none') {
            renderScreen();
        }
    }
}

function updateUILanguage() {
    const lang = AppState.language;
    const strings = TRANSLATIONS[lang];

    // Actualizar elementos con data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (strings[key]) {
            el.textContent = strings[key];
        }
    });

    // Actualizar placeholders si existen
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (strings[key]) {
            el.placeholder = strings[key];
        }
    });
}

function t(key) {
    return TRANSLATIONS[AppState.language][key] || key;
}

// ============================================
// Utilidades
// ============================================

function goToIntro() {
    window.location.reload();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// ============================================
// Intro Screen - Función de entrada
// ============================================

function enterApp() {
    const introScreen = document.getElementById('intro-screen');
    const runwayBg = document.querySelector('.runway-bg');
    const planeFlyBy = document.querySelector('.plane-fly-by');
    const runwayLights = document.querySelector('.runway-lights');
    const appContainer = document.getElementById('app');

    // Animar salida de la intro
    introScreen.classList.add('fade-out');

    // Después de la animación, mostrar la app principal
    setTimeout(() => {
        introScreen.style.display = 'none';

        // Mostrar elementos del fondo
        runwayBg.classList.add('show');
        planeFlyBy.classList.add('show');
        runwayLights.classList.add('show');
        appContainer.classList.add('show');

        // Renderizar la pantalla principal
        renderScreen();
    }, 800);
}

function loadUserData() {
    const savedUser = localStorage.getItem('oaciUser');
    if (savedUser) {
        AppState.user = JSON.parse(savedUser);
    }
}

function saveUserData() {
    localStorage.setItem('oaciUser', JSON.stringify(AppState.user));
}

// ============================================
// Renderizado de Pantallas
// ============================================

function renderScreen() {
    const app = document.getElementById('app');

    switch (AppState.currentScreen) {
        case 'home':
            app.innerHTML = renderHomeScreen();
            break;
        case 'quiz':
            app.innerHTML = renderQuizScreen();
            break;
        case 'results':
            app.innerHTML = renderResultsScreen();
            break;
    }
}

// ============================================
// Home Screen
// ============================================

function renderHomeScreen() {
    return `
        <div class="home-screen">
            <header class="header">
                <div class="header-actions">
                    <button class="btn btn-secondary btn-sm" onclick="goToIntro()">
                        <i class="fas fa-home"></i> ${t('btn_home')}
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="showProgress()">
                        <i class="fas fa-chart-bar"></i> ${t('btn_progress')}
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="showInfoModal()">
                        <i class="fas fa-info-circle"></i> ${t('btn_info')}
                    </button>
                    <button class="btn-danger-sm" onclick="resetUser()">
                        <i class="fas fa-user-slash"></i> ${t('btn_change_user')}
                    </button>
                </div>
                <div class="logo-container">
                    <img src="./assets/logo-intro.jpg" alt="OACI Logo" class="logo">
                </div>
                <h1>${t('home_title')}</h1>
                <p class="subtitle">${t('home_subtitle')}</p>
            </header>
            
            <div class="annexes-grid">
                ${ANNEXES_DATA.map(annex => renderAnnexCard(annex)).join('')}
            </div>
        </div>
    `;
}

function renderAnnexCard(annex) {
    const title = typeof annex.title === 'string' ? annex.title : (annex.title[AppState.language] || annex.title['es']);
    const description = typeof annex.description === 'string' ? annex.description : (annex.description[AppState.language] || annex.description['es']);
    const questions = Array.isArray(annex.questions) ? annex.questions : (annex.questions[AppState.language] || annex.questions['es'] || []);
    const questionCount = questions.length;

    return `
        <div class="annex-card" onclick="startQuiz(${annex.id})">
            <div class="annex-header">
                <span class="annex-number">Anexo ${annex.id}</span>
                <span class="annex-icon">${annex.icon}</span>
            </div>
            <h3>${title}</h3>
            <p>${description}</p>
            <div class="annex-card-footer">
                <span class="question-count">
                    <i class="fas fa-question-circle"></i> ${questionCount} ${t('annex_card_questions')}
                </span>
                <button class="start-btn">
                    ${t('annex_card_start')} <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;
}

// ============================================
// Quiz Functions
// ============================================

function startQuiz(annexId) {
    AppState.selectedAnnexForQuiz = annexId;

    // Verificar si el usuario ya tiene datos guardados
    if (!AppState.user.firstName || !AppState.user.lastName) {
        showUserModal();
    } else {
        initializeQuiz(annexId);
    }
}

function showUserModal() {
    document.getElementById('user-modal').classList.remove('hidden');

    // Pre-rellenar si hay datos
    if (AppState.user.firstName) {
        document.getElementById('user-firstname').value = AppState.user.firstName;
    }
    if (AppState.user.lastName) {
        document.getElementById('user-lastName').value = AppState.user.lastName;
    }
}

function saveUserAndStart(event) {
    event.preventDefault();

    AppState.user.firstName = document.getElementById('user-firstname').value.trim();
    AppState.user.lastName = document.getElementById('user-lastname').value.trim();

    saveUserData();

    document.getElementById('user-modal').classList.add('hidden');
    initializeQuiz(AppState.selectedAnnexForQuiz);
}

function initializeQuiz(annexId) {
    const annex = ANNEXES_DATA.find(a => a.id === annexId);

    AppState.currentAnnex = annex;
    AppState.currentQuestionIndex = 0;

    // Aleatorizar preguntas y sus opciones
    const questionsForLang = Array.isArray(annex.questions) ? annex.questions : (annex.questions[AppState.language] || annex.questions['es'] || []);
    AppState.shuffledQuestions = JSON.parse(JSON.stringify(questionsForLang)); // Clonar
    shuffleArray(AppState.shuffledQuestions);

    AppState.shuffledQuestions.forEach(q => {
        const optionsWithIndices = q.options.map((opt, idx) => ({ text: opt, originalIndex: idx }));
        shuffleArray(optionsWithIndices);
        q.options = optionsWithIndices.map(o => o.text);
        q.correct = optionsWithIndices.findIndex(o => o.originalIndex === q.correct);
    });

    AppState.answers = new Array(questionsForLang.length).fill(null);
    AppState.score = 0;
    AppState.currentScreen = 'quiz';

    renderScreen();
}

function renderQuizScreen() {
    const annex = AppState.currentAnnex;
    const questions = Array.isArray(annex.questions) ? annex.questions : (annex.questions[AppState.language] || annex.questions['es'] || []);
    const question = AppState.shuffledQuestions[AppState.currentQuestionIndex];
    const totalQuestions = questions.length;
    const progress = ((AppState.currentQuestionIndex + 1) / totalQuestions) * 100;
    const currentAnswer = AppState.answers[AppState.currentQuestionIndex];

    const title = typeof annex.title === 'string' ? annex.title : (annex.title[AppState.language] || annex.title['es']);

    return `
        <div class="quiz-screen">
            <div class="quiz-header">
                <div class="quiz-header-top">
                    <button class="back-btn" onclick="goHome()">
                        <i class="fas fa-arrow-left"></i> ${t('quiz_exit')}
                    </button>
                    <span class="quiz-title">${annex.icon} Anexo ${annex.id} - ${title}</span>
                    <span class="quiz-progress-info">
                        ${AppState.currentQuestionIndex + 1} / ${totalQuestions}
                    </span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
            
            <div class="question-card">
                ${question.scenario ? `
                    <div class="question-scenario">
                        <i class="fas fa-clipboard-list"></i>
                        <strong>${t('quiz_scenario')}:</strong> ${question.scenario}
                    </div>
                ` : ''}
                
                <p class="question-text">${question.question}</p>
                
                <div class="options-list">
                    ${question.options.map((option, index) => {
        const letter = String.fromCharCode(65 + index);
        let btnClass = 'option-btn';

        if (currentAnswer !== null) {
            btnClass += ' disabled';
            if (index === question.correct) {
                btnClass += ' correct';
            } else if (index === currentAnswer && currentAnswer !== question.correct) {
                btnClass += ' incorrect';
            }
        } else if (currentAnswer === index) {
            btnClass += ' selected';
        }

        return `
                            <button class="${btnClass}" onclick="selectAnswer(${index})" ${currentAnswer !== null ? 'disabled' : ''}>
                                <span class="option-letter">${letter}</span>
                                <span>${option}</span>
                            </button>
                        `;
    }).join('')}
                </div>
            </div>
            
            <div class="quiz-navigation">
                <button class="btn btn-secondary" onclick="prevQuestion()" ${AppState.currentQuestionIndex === 0 ? 'disabled' : ''}>
                    <i class="fas fa-chevron-left"></i> ${t('quiz_prev')}
                </button>
                
                ${AppState.currentQuestionIndex === totalQuestions - 1 ? `
                    <button class="btn btn-primary" onclick="finishQuiz()" ${currentAnswer === null ? 'disabled' : ''}>
                        ${t('quiz_finish')} <i class="fas fa-flag-checkered"></i>
                    </button>
                ` : `
                    <button class="btn btn-primary" onclick="nextQuestion()" ${currentAnswer === null ? 'disabled' : ''}>
                        ${t('quiz_next')} <i class="fas fa-chevron-right"></i>
                    </button>
                `}
            </div>
        </div>
    `;
}

function selectAnswer(optionIndex) {
    if (AppState.answers[AppState.currentQuestionIndex] !== null) return;

    AppState.answers[AppState.currentQuestionIndex] = optionIndex;

    // Verificar si es correcta utilizando las preguntas mezcladas
    const question = AppState.shuffledQuestions[AppState.currentQuestionIndex];
    if (optionIndex === question.correct) {
        AppState.score++;
    }

    renderScreen();
}

function nextQuestion() {
    if (AppState.currentQuestionIndex < AppState.shuffledQuestions.length - 1) {
        AppState.currentQuestionIndex++;
        renderScreen();
    }
}

function prevQuestion() {
    if (AppState.currentQuestionIndex > 0) {
        AppState.currentQuestionIndex--;
        renderScreen();
    }
}

function finishQuiz() {
    AppState.currentScreen = 'results';
    renderScreen();
}

function goHome() {
    if (confirm('¿Estás seguro de que quieres salir? Perderás tu progreso actual.')) {
        AppState.currentScreen = 'home';
        AppState.currentAnnex = null;
        AppState.shuffledQuestions = [];
        AppState.answers = [];
        AppState.score = 0;
        renderScreen();
    }
}

// ============================================
// Results Screen
// ============================================

function renderResultsScreen() {
    const annex = AppState.currentAnnex;
    const title = typeof annex.title === 'string' ? annex.title : (annex.title[AppState.language] || annex.title['es']);
    const questions = Array.isArray(annex.questions) ? annex.questions : (annex.questions[AppState.language] || annex.questions['es'] || []);
    const total = questions.length;
    const percentage = Math.round((AppState.score / total) * 100);
    const isPerfect = percentage === 100;

    return `
        <div class="results-screen">
            <div class="results-card">
                <div class="results-icon ${isPerfect ? 'success' : 'partial'}">
                    ${isPerfect ? '<i class="fas fa-trophy"></i>' : '<i class="fas fa-chart-line"></i>'}
                </div>
                
                <h2>${isPerfect ? t('results_congrats') : t('results_try_again')}</h2>
                <p class="results-subtitle">
                    ${isPerfect
            ? t('results_perfect')
            : t('results_keep_practicing')}
                </p>
                
                <div class="score-display">
                    <div class="score-percentage">${percentage}%</div>
                    <p class="score-details">
                        ${AppState.score} de ${total} ${t('annex_card_questions')}
                    </p>
                </div>
                
                ${isPerfect ? `
                    <div class="certificate-notice">
                        <i class="fas fa-certificate"></i>
                        ${t('results_cert_notice')}
                    </div>
                ` : ''}
                
                <div class="results-actions">
                    ${isPerfect ? `
                        <button class="btn btn-success btn-block" onclick="showCertificate()">
                            <i class="fas fa-award"></i> ${t('results_view_cert')}
                        </button>
                    ` : ''}
                    
                    <button class="btn btn-primary btn-block" onclick="retryQuiz()">
                        <i class="fas fa-redo"></i> ${t('results_retry')}
                    </button>
                    
                    <button class="btn btn-secondary btn-block" onclick="goHomeFromResults()">
                        <i class="fas fa-home"></i> ${t('results_back_home')}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function retryQuiz() {
    initializeQuiz(AppState.currentAnnex.id);
}

function goHomeFromResults() {
    AppState.currentScreen = 'home';
    AppState.currentAnnex = null;
    AppState.shuffledQuestions = [];
    AppState.answers = [];
    AppState.score = 0;
    renderScreen();
}

// ============================================
// Certificate Functions
// ============================================

function showCertificate() {
    const annex = AppState.currentAnnex;
    const modal = document.getElementById('certificate-modal');

    const annexData = ANNEXES_DATA.find(a => a.id === AppState.currentAnnex.id);
    const questions = Array.isArray(annexData.questions) ? annexData.questions : (annexData.questions[AppState.language] || annexData.questions['es'] || []);
    const title = typeof annexData.title === 'string' ? annexData.title : (annexData.title[AppState.language] || annexData.title['es']);

    document.getElementById('certificate-name').textContent = `${AppState.user.firstName} ${AppState.user.lastName}`;
    document.getElementById('certificate-annex').textContent = `Anexo ${annexData.id} - ${title}`;
    document.getElementById('certificate-date').textContent = new Date().toLocaleDateString(
        'es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Resetear estado de pago al abrir
    AppState.isPaid = false;
    updateCertificateUI();

    modal.classList.remove('hidden');
}

function updateCertificateUI() {
    const paymentUI = document.getElementById('payment-ui');
    const downloadUI = document.getElementById('download-ui');

    if (AppState.isPaid) {
        paymentUI.classList.add('hidden');
        downloadUI.classList.remove('hidden');
    } else {
        paymentUI.classList.remove('hidden');
        downloadUI.classList.add('hidden');
    }
}

function processPayment() {
    // Abrir link de PayPal
    window.open('https://www.paypal.com/ncp/payment/A98BAR9DT7CHL', '_blank');

    // Mostrar el área de confirmación
    document.getElementById('payment-confirm-area').classList.remove('hidden');
    document.getElementById('pay-btn-main').classList.add('disabled');
}

function confirmPayment() {
    // Simulación de confirmación de pago
    AppState.isPaid = true;
    updateCertificateUI();
}

function closeCertificateModal() {
    document.getElementById('certificate-modal').classList.add('hidden');
}

function downloadCertificatePDF() {
    const element = document.getElementById('certificate-content');
    const annex = AppState.currentAnnex;

    const opt = {
        margin: [10, 10, 10, 10],
        filename: `Certificado_Anexo_${annex.id}_${AppState.user.lastName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            logging: false,
            letterRendering: true
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'landscape'
        }
    };

    // Generar PDF
    html2pdf().set(opt).from(element).save().then(() => {
        // Notificar éxito (opcional)
    });
}

function downloadProgressPDF() {
    // Usar el nuevo sistema de impresión que es 100% fiable en Chrome
    printProgress();
}

function printProgress() {
    const progress = loadProgress();
    const userName = `${AppState.user.firstName || ''} ${AppState.user.lastName || 'Usuario'}`;
    const printSection = document.getElementById('print-section');

    // Calcular estadísticas
    const totalAnnexes = ANNEXES_DATA.length;
    const completedAnnexes = Object.values(progress).filter(p => p.completed).length;
    const attemptedAnnexes = Object.keys(progress).length;
    const avgScore = attemptedAnnexes > 0
        ? Math.round(Object.values(progress).reduce((sum, p) => sum + p.percentage, 0) / attemptedAnnexes)
        : 0;

    printSection.innerHTML = `
        <div class="print-header" style="text-align: center; border-bottom: 2px solid #1e3a8a; padding-bottom: 10px; margin-bottom: 20px;">
            <h1 style="margin:0; color:#1e3a8a;">REPORTE DE PROGRESO - CUESTIONARIOS OACI</h1>
            <p style="margin:10px 0; font-size: 18px;">Usuario: <strong>${userName}</strong></p>
            <p style="font-size:12px; color:#666;">Generado el ${new Date().toLocaleDateString()} a las ${new Date().toLocaleTimeString()}</p>
        </div>

        <div style="display: flex; justify-content: space-around; margin: 30px 0; background: #f1f5f9; padding: 20px; border-radius: 8px; border: 1px solid #ddd;">
            <div style="text-align: center;">
                <h2 style="margin: 0; color: #1e3a8a;">${completedAnnexes} / ${totalAnnexes}</h2>
                <p style="margin: 5px 0 0; font-size: 11px; text-transform: uppercase; color: #64748b;">Anexos Completados</p>
            </div>
            <div style="text-align: center;">
                <h2 style="margin: 0; color: #1e3a8a;">${attemptedAnnexes}</h2>
                <p style="margin: 5px 0 0; font-size: 11px; text-transform: uppercase; color: #64748b;">Anexos Intentados</p>
            </div>
            <div style="text-align: center;">
                <h2 style="margin: 0; color: #1e3a8a;">${avgScore}%</h2>
                <p style="margin: 5px 0 0; font-size: 11px; text-transform: uppercase; color: #64748b;">Promedio General</p>
            </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <thead>
                <tr style="background-color: #1e3a8a; color: white;">
                    <th style="padding: 12px; text-align: center; border: 1px solid #ddd; width: 40px;">#</th>
                    <th style="padding: 12px; text-align: left; border: 1px solid #ddd;">Nombre del Anexo</th>
                    <th style="padding: 12px; text-align: center; border: 1px solid #ddd; width: 120px;">Estado</th>
                    <th style="padding: 12px; text-align: center; border: 1px solid #ddd; width: 100px;">Puntaje</th>
                </tr>
            </thead>
            <tbody>
                ${ANNEXES_DATA.map(annex => {
        const p = progress[annex.id];
        const status = p ? (p.completed ? 'COMPLETADO' : 'EN CURSO') : 'PENDIENTE';
        const score = p ? `${p.percentage}%` : '---';
        const rowBg = p ? (p.completed ? '#f0fdf4' : '#fffbeb') : '#ffffff';

        return `
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold;">${annex.id}</td>
                            <td style="padding: 10px; border: 1px solid #ddd;">${annex.title}</td>
                            <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">${status}</td>
                            <td style="padding: 10px; border: 1px solid #ddd; text-align: center; font-weight: bold;">${score}</td>
                        </tr>
                    `;
    }).join('')}
            </tbody>
        </table>

        <div style="margin-top: 50px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 20px;">
            Este es un reporte oficial generado por la Aplicación Comprobador de Conocimientos OACI Anexos.
        </div>
    `;

    // Lanzar la impresión nativa. En Chrome permite "Guardar como PDF".
    window.print();
}

function resetUser() {
    if (confirm('¿Estás seguro de que quieres cambiar de usuario? Se borrará el nombre actual y todo el progreso acumulado.')) {
        localStorage.removeItem('oaciUser');
        localStorage.removeItem('oaciProgress');
        window.location.reload();
    }
}

function showProgress() {
    const progress = loadProgress();
    const modal = document.getElementById('progress-modal');
    const body = document.getElementById('progress-body');

    // Calcular estadísticas
    const totalAnnexes = ANNEXES_DATA.length;
    const completedAnnexes = Object.values(progress).filter(p => p.completed).length;
    const attemptedAnnexes = Object.keys(progress).length;
    const avgScore = attemptedAnnexes > 0
        ? Math.round(Object.values(progress).reduce((sum, p) => sum + p.percentage, 0) / attemptedAnnexes)
        : 0;

    body.innerHTML = `
        <div class="progress-user-info">
            <h3>${AppState.user.firstName} ${AppState.user.lastName}</h3>
            <p>${t('progress_global_summary')}</p>
        </div>
        
        <div class="progress-summary">
            <div class="progress-stat">
                <div class="progress-stat-value">${completedAnnexes}/${totalAnnexes}</div>
                <div class="progress-stat-label">${t('progress_stat_completed')}</div>
            </div>
            <div class="progress-stat">
                <div class="progress-stat-value">${attemptedAnnexes}</div>
                <div class="progress-stat-label">${t('progress_stat_attempted')}</div>
            </div>
            <div class="progress-stat">
                <div class="progress-stat-value">${avgScore}%</div>
                <div class="progress-stat-label">${t('progress_stat_avg')}</div>
            </div>
        </div>

        <div class="progress-annexes-list">
            ${ANNEXES_DATA.map(annex => {
        const p = progress[annex.id];
        const title = typeof annex.title === 'string' ? annex.title : (annex.title[AppState.language] || annex.title['es']);
        const statusClass = p ? (p.completed ? 'completed' : 'in-progress') : 'pending';
        const score = p ? `${p.percentage}%` : '---';
        const statusLabel = p ? (p.completed ? t('progress_status_completed') : t('progress_status_in_progress')) : t('progress_status_pending');

        return `
                    <div class="progress-annex-item ${statusClass}" style="border-left: 4px solid ${p ? (p.completed ? '#22c55e' : '#f59e0b') : '#64748b'};">
                        <div style="flex: 1;">
                            <div style="font-weight: 600; font-size: 0.9rem;">Anexo ${annex.id}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">${annex.title}</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-weight: 700; color: var(--accent-blue-light);">${score}</div>
                            <div style="font-size: 0.7rem; text-transform: uppercase; color: var(--text-muted);">${statusLabel}</div>
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;

    modal.classList.remove('hidden');
}

function closeProgressModal() {
    document.getElementById('progress-modal').classList.add('hidden');
}

function showInfoModal() {
    document.getElementById('info-modal').classList.remove('hidden');
}

function closeInfoModal() {
    document.getElementById('info-modal').classList.add('hidden');
}

function showTermsModal() {
    document.getElementById('terms-modal').classList.remove('hidden');
}

function closeTermsModal() {
    document.getElementById('terms-modal').classList.add('hidden');
}

function showPrivacyModal() {
    document.getElementById('privacy-modal').classList.remove('hidden');
}

function closePrivacyModal() {
    document.getElementById('privacy-modal').classList.add('hidden');
}

function showDeveloperModal() {
    document.getElementById('developer-modal').classList.remove('hidden');
}

function closeDeveloperModal() {
    document.getElementById('developer-modal').classList.add('hidden');
}

// ============================================
// Funciones de Progreso
// ============================================

function loadProgress() {
    const savedProgress = localStorage.getItem('oaciProgress');
    return savedProgress ? JSON.parse(savedProgress) : {};
}

function saveProgress(annexId, score, total) {
    const progress = loadProgress();
    const percentage = Math.round((score / total) * 100);

    // Solo guardar si es mejor que el puntaje anterior para ese anexo
    if (!progress[annexId] || percentage > progress[annexId].percentage) {
        progress[annexId] = {
            score: score,
            total: total,
            percentage: percentage,
            completed: percentage === 100,
            date: new Date().toISOString()
        };
        localStorage.setItem('oaciProgress', JSON.stringify(progress));
    }
}

// ============================================
// Guardar progreso al terminar quiz
// ============================================

// Modificar finishQuiz para guardar progreso
const originalFinishQuiz = finishQuiz;
finishQuiz = function () {
    // Guardar progreso antes de mostrar resultados
    saveProgress(
        AppState.currentAnnex.id,
        AppState.score,
        AppState.currentAnnex.questions.length
    );
    // Llamar función original
    originalFinishQuiz();
};
