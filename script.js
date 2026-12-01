// ============ DATA APLIKASI ============
// ✏️ TAMBAHKAN APLIKASI ANDA DI SINI
const apps = [
    {
        name: "Google Workspace",
        desc: "Email, Drive, Docs, Calendar — semua dalam satu tempat",
        icon: "📧",
        url: "https://workspace.google.com",
        category: "produktivitas"
    },
    {
        name: "Microsoft 365",
        desc: "Word, Excel, PowerPoint, Teams untuk kolaborasi",
        icon: "📊",
        url: "https://www.office.com",
        category: "produktivitas"
    },
    {
        name: "SAP Finance",
        desc: "Sistem keuangan & akuntansi perusahaan",
        icon: "💰",
        url: "https://www.sap.com",
        category: "keuangan"
    },
    {
        name: "Mekari Jurnal",
        desc: "Software akuntansi online untuk UKM & enterprise",
        icon: "📒",
        url: "https://www.mekari.com",
        category: "keuangan"
    },
    {
        name: "HRIS Talenta",
        desc: "Manajemen karyawan, absensi, payroll terintegrasi",
        icon: "👥",
        url: "https://www.talenta.co",
        category: "hr"
    },
    {
        name: "LinkedIn",
        desc: "Jejaring profesional & rekrutmen karyawan",
        icon: "💼",
        url: "https://www.linkedin.com",
        category: "hr"
    },
    {
        name: "Jira",
        desc: "Project management & issue tracking untuk tim IT",
        icon: "🐛",
        url: "https://www.atlassian.com/software/jira",
        category: "it"
    },
    {
        name: "GitHub",
        desc: "Repository & kolaborasi kode untuk developer",
        icon: "🐙",
        url: "https://github.com",
        category: "it"
    },
    {
        name: "Slack",
        desc: "Komunikasi tim real-time dengan channel terorganisir",
        icon: "💬",
        url: "https://slack.com",
        category: "komunikasi"
    },
    {
        name: "Zoom",
        desc: "Video conference untuk meeting & webinar",
        icon: "📹",
        url: "https://zoom.us",
        category: "komunikasi"
    },
    {
        name: "Trello",
        desc: "Kanban board untuk manajemen tugas visual",
        icon: "📋",
        url: "https://trello.com",
        category: "produktivitas"
    },
    {
        name: "Notion",
        desc: "All-in-one workspace untuk catatan & wiki tim",
        icon: "📝",
        url: "https://www.notion.so",
        category: "produktivitas"
    }
];

// ============ VARIABEL GLOBAL ============
const appGrid = document.getElementById('appGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.getElementById('filterButtons');
const emptyState = document.getElementById('emptyState');
const modal = document.getElementById('appModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const themeToggle = document.getElementById('themeToggle');

let currentCategory = 'all';
let currentSearch = '';

// ============ RENDER APLIKASI ============
function renderApps() {
    const filtered = apps.filter(app => {
        const matchCategory = currentCategory === 'all' || app.category === currentCategory;
        const matchSearch = app.name.toLowerCase().includes(currentSearch) ||
                            app.desc.toLowerCase().includes(currentSearch) ||
                            app.category.toLowerCase().includes(currentSearch);
        return matchCategory && matchSearch;
    });

    appGrid.innerHTML = '';

    if (filtered.length === 0) {
        emptyState.style.display = 'block';
        return;
    }

    emptyState.style.display = 'none';

    filtered.forEach((app, index) => {
        const card = document.createElement('div');
        card.className = 'app-card';
        card.style.animation = `fadeIn 0.4s ${index * 0.05}s both`;
        card.innerHTML = `
            <div class="app-icon">${app.icon}</div>
            <h3 class="app-name">${app.name}</h3>
            <p class="app-desc">${app.desc}</p>
            <span class="app-category">${app.category}</span>
        `;
        card.addEventListener('click', () => openModal(app));
        appGrid.appendChild(card);
    });
}

// ============ MODAL ============
function openModal(app) {
    modalBody.innerHTML = `
        <div class="modal-icon">${app.icon}</div>
        <h2>${app.name}</h2>
        <p>${app.desc}</p>
        <a href="${app.url}" target="_blank" rel="noopener noreferrer" class="modal-btn">
            🚀 Buka Aplikasi
        </a>
    `;
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// ============ SEARCH ============
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase().trim();
    renderApps();
});

// ============ FILTER ============
filterButtons.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderApps();
    }
});

// ============ DARK MODE ============
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', theme);
}

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(current === 'light' ? 'dark' : 'light');
});

// Load theme dari localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// ============ INIT ============
renderApps();

// Keyboard shortcut: Tekan "/" untuk fokus ke search
document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput.focus();
    }
    if (e.key === 'Escape') closeModal();
});
