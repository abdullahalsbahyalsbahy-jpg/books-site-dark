// ===== Sample Books Data =====
const booksData = [
    {
        id: 1,
        title: "أولاد حارتنا",
        author: "نجيب محفوظ",
        category: "literature",
        icon: "📕",
        rating: 4.8,
        price: "120 ج.م",
        description: "رواية رمزية للكاتب نجيب محفوظ، تحكي قصة عائلة في حارة مصرية عبر الأجيال.",
        pages: 552,
        image: "images/books/awlad-haretna.jpg"
    },
    {
        id: 2,
        title: "تاريخ موجز للزمن",
        author: "ستيفن هوكينج",
        category: "science",
        icon: "📗",
        rating: 4.9,
        price: "180 ج.م",
        description: "كتاب علمي يستكشف أسرار الكون والوقت والفضاء بطريقة مبسطة.",
        pages: 256,
        image: "images/books/brief-history-time.jpg"
    },
    {
        id: 3,
        title: "مقدمة ابن خلدون",
        author: "ابن خلدون",
        category: "history",
        icon: "📘",
        rating: 4.7,
        price: "200 ج.م",
        description: "من أهم كتب التاريخ والاجتماع، يقدم فيه ابن خلدون نظرياته في علم العمران.",
        pages: 800,
        image: "images/books/ibn-khaldun.jpg"
    },
    {
        id: 4,
        title: "رياض الصالحين",
        author: "الإمام النووي",
        category: "religion",
        icon: "📙",
        rating: 5.0,
        price: "150 ج.م",
        description: "مجموعة من الأحاديث النبوية الصحيحة مرتبة على الأبواب.",
        pages: 720,
        image: "images/books/riyad-salihin.jpg"
    },
    {
        id: 5,
        title: "الأب الغني والأب الفقير",
        author: "روبرت كيوساكي",
        category: "development",
        icon: "📕",
        rating: 4.6,
        price: "160 ج.م",
        description: "كتاب في التنمية المالية يغير طريقة تفكيرك في المال والاستثمار.",
        pages: 336,
        image: "images/books/rich-dad.jpg"
    },
    {
        id: 6,
        title: "فن اللامبالاة",
        author: "مارك مانسون",
        category: "development",
        icon: "📗",
        rating: 4.5,
        price: "140 ج.م",
        description: "كتاب يساعدك على التركيز على ما يهم فعلاً في الحياة.",
        pages: 224,
        image: "images/books/subtle-art.jpg"
    },
    {
        id: 7,
        title: "موسم الهجرة إلى الشمال",
        author: "الطيب صالح",
        category: "literature",
        icon: "📘",
        rating: 4.8,
        price: "130 ج.م",
        description: "رواية من أهم الأعمال الأدبية العربية الحديثة.",
        pages: 248,
        image: "images/books/season-migration.jpg"
    },
    {
        id: 8,
        title: "الكون من لا شيء",
        author: "لورنس كراوس",
        category: "science",
        icon: "📙",
        rating: 4.4,
        price: "170 ج.م",
        description: "رحلة علمية مثيرة لكشف أسرار نشأة الكون.",
        pages: 264,
        image: "images/books/universe-nothing.jpg"
    },
    {
        id: 9,
        title: "سيرة ابن هشام",
        author: "ابن هشام",
        category: "history",
        icon: "📕",
        rating: 4.9,
        price: "190 ج.م",
        description: "السيرة النبوية الشريفة بأسلوب أدبي راقٍ.",
        pages: 950,
        image: "images/books/sira-ibn-hisham.jpg"
    },
    {
        id: 10,
        title: "تربية الأبناء في الإسلام",
        author: "عبد الله ناصح علوان",
        category: "religion",
        icon: "📗",
        rating: 4.7,
        price: "110 ج.م",
        description: "دليل شامل لتربية الأطفال وفق المنهج الإسلامي.",
        pages: 480,
        image: "images/books/tarbiyat-abna.jpg"
    },
    {
        id: 11,
        title: "العادات الذرية",
        author: "جيمس كلير",
        category: "development",
        icon: "📘",
        rating: 4.8,
        price: "155 ج.م",
        description: "تعلم كيف تبني عادات صغيرة تحقق تغييرات كبيرة.",
        pages: 320,
        image: "images/books/atomic-habits.jpg"
    },
    {
        id: 12,
        title: "مغامرات في عالم الفضاء",
        author: "أحمد خالد توفيق",
        category: "children",
        icon: "📙",
        rating: 4.6,
        price: "85 ج.م",
        description: "قصة مشوقة للأطفال تأخذهم في رحلة إلى الفضاء.",
        pages: 128,
        image: "images/books/space-adventure.jpg"
    }
];

// ===== DOM Elements =====
const booksGrid = document.getElementById('booksGrid');
const searchInput = document.getElementById('searchInput');
const bookModal = document.getElementById('bookModal');
const modalBody = document.getElementById('modalBody');
const scrollTopBtn = document.getElementById('scrollTop');
const navLinks = document.querySelector('.nav-links');
const themeToggle = document.getElementById('themeToggle');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderBooks(booksData);
    setupEventListeners();
    animateStats();
    setupScrollEffects();
    setupResponsiveMenu();
    handleResize();
});

// ===== Responsive Menu Handler =====
function setupResponsiveMenu() {
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.querySelector('.menu-toggle');
    
    // إغلاق القائمة لما تضغط على أي لينك (في الموبايل)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 768) {
                navLinks.classList.remove('active');
            }
        });
    });

    // إغلاق القائمة لما تضغط برا
    document.addEventListener('click', (e) => {
        if (window.innerWidth < 768) {
            if (!e.target.closest('.navbar') && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });

    // إغلاق بـ Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    });
}

// ===== Handle Window Resize =====
let resizeTimer;
function handleResize() {
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            const navLinks = document.querySelector('.nav-links');
            const menuToggle = document.querySelector('.menu-toggle');
            
            // إعادة تعيين حالة القائمة عند تغيير حجم الشاشة
            if (window.innerWidth >= 768) {
                navLinks.classList.remove('active');
                navLinks.style.display = '';
            } else {
                navLinks.style.display = '';
            }
            
            // إعادة رسم الكتب لتتناسب مع الحجم الجديد
            renderBooks(booksData);
        }, 250);
    });

    // Handle orientation change
    window.addEventListener('orientationchange', () => {
        setTimeout(() => {
            renderBooks(booksData);
        }, 300);
    });
}

// ===== Render Books =====
function renderBooks(books) {
    if (books.length === 0) {
        booksGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <p style="font-size: 1.2rem; color: var(--text-light);">😔 لا توجد كتب مطابقة</p>
            </div>
        `;
        return;
    }

    booksGrid.innerHTML = books.map(book => `
        <div class="book-card" onclick="openBookDetails(${book.id})" data-category="${book.category}">
            <div class="book-cover" style="background: linear-gradient(135deg, ${getGradient(book.category)})">
                ${book.image 
                    ? `<img src="${book.image}" alt="${book.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                       <span class="book-cover-fallback" style="font-size: 5rem; display: none;">${book.icon}</span>`
                    : `<span style="font-size: 5rem;">${book.icon}</span>`
                }
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">✍️ ${book.author}</p>
                <div class="book-meta">
                    <span class="book-rating">⭐ ${book.rating}</span>
                    <span class="book-price">${book.price}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Get Gradient by Category =====
function getGradient(category) {
    const gradients = {
        literature: '#FF6B6B, #C44569',
        science: '#4ECDC4, #44A08D',
        history: '#F8B500, #F5576C',
        religion: '#A8E063, #56AB2F',
        development: '#667eea, #764ba2',
        children: '#FFA17F, #FFC371'
    };
    return gradients[category] || '#4A90E2, #7B68EE';
}

// ===== Filter Books =====
function filterBooks(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and render
    const filtered = category === 'all' 
        ? booksData 
        : booksData.filter(book => book.category === category);
    
    renderBooks(filtered);
    
    // Smooth scroll to books
    document.getElementById('books').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== Search Books =====
function searchBooks() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (!query) {
        renderBooks(booksData);
        return;
    }

    const results = booksData.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.description.toLowerCase().includes(query)
    );

    renderBooks(results);
    document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
}

// Search on Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBooks();
});

// ===== Book Details Modal =====
function openBookDetails(bookId) {
    const book = booksData.find(b => b.id === bookId);
    if (!book) return;

    modalBody.innerHTML = `
        <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, ${getGradient(book.category)}); color: white; border-radius: var(--border-radius) var(--border-radius) 0 0;">
            <div style="font-size: 6rem; margin-bottom: 1rem;">${book.icon}</div>
            <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${book.title}</h2>
            <p style="opacity: 0.9;">✍️ ${book.author}</p>
        </div>
        <div style="padding: 2rem;">
            <div style="display: flex; justify-content: space-around; margin-bottom: 2rem; padding: 1rem; background: var(--bg-color); border-radius: 10px;">
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; color: var(--secondary-color);">⭐ ${book.rating}</div>
                    <small style="color: var(--text-light);">التقييم</small>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; color: var(--primary-color);">📄 ${book.pages}</div>
                    <small style="color: var(--text-light);">صفحة</small>
                </div>
                <div style="text-align: center;">
                    <div style="font-size: 1.5rem; color: var(--accent-color);">${book.price}</div>
                    <small style="color: var(--text-light);">السعر</small>
                </div>
            </div>
            <h3 style="margin-bottom: 1rem; color: var(--text-color);">📖 عن الكتاب</h3>
            <p style="color: var(--text-light); line-height: 1.8; margin-bottom: 2rem;">${book.description}</p>
            <div style="display: flex; gap: 1rem;">
                <button onclick="alert('تم إضافة الكتاب إلى السلة!')" style="flex: 1; background: var(--primary-color); color: white; border: none; padding: 0.8rem; border-radius: 8px; cursor: pointer; font-family: inherit; font-weight: 600; transition: var(--transition);">🛒 أضف للسلة</button>
                <button onclick="alert('تم تحميل الكتاب!')" style="flex: 1; background: var(--accent-color); color: white; border: none; padding: 0.8rem; border-radius: 8px; cursor: pointer; font-family: inherit; font-weight: 600; transition: var(--transition);">📥 تحميل</button>
            </div>
        </div>
    `;

    bookModal.classList.add('active');
}

function closeModal() {
    bookModal.classList.remove('active');
}

// Close modal on outside click
bookModal.addEventListener('click', (e) => {
    if (e.target === bookModal) closeModal();
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== Contact Form =====
function submitForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Show loading
    const submitBtn = event.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span>';
    submitBtn.disabled = true;

    // Simulate sending
    setTimeout(() => {
        alert(`شكراً ${data.name}! تم استلام رسالتك بنجاح. سنتواصل معك قريباً.`);
        event.target.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// ===== Mobile Menu =====
function toggleMenu() {
    navLinks.classList.toggle('active');
}

// ===== Scroll to Top =====
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== Scroll to Books =====
function scrollToBooks() {
    document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
}

// ===== Setup Event Listeners =====
function setupEventListeners() {
    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu
                navLinks.classList.remove('active');
                // Update active link
                document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
}

// ===== Animate Stats Counter =====
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target.toLocaleString('ar-EG') + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current).toLocaleString('ar-EG');
        }
    }, 30);
}

// ===== Scroll Effects =====
function setupScrollEffects() {
    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        // Header shadow on scroll
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.08)';
        }
    });

    // Animate book cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe book cards when rendered
    const observeCards = () => {
        document.querySelectorAll('.book-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease';
            cardObserver.observe(card);
        });
    };

    // Initial observation
    setTimeout(observeCards, 100);

    // Re-observe when books are filtered/searched
    const originalRender = renderBooks;
    renderBooks = function(books) {
        originalRender(books);
        setTimeout(observeCards, 50);
    };
}

// ===== Category Card Click =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        // Update filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent.includes(getCategoryArabic(category))) {
                btn.classList.add('active');
            }
        });
        // Filter books
        const filtered = booksData.filter(book => book.category === category);
        renderBooks(filtered);
        document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
    });
});

function getCategoryArabic(category) {
    const map = {
        literature: 'الأدب',
        science: 'العلوم',
        history: 'التاريخ',
        religion: 'الدين',
        development: 'التنمية',
        children: 'أطفال'
    };
    return map[category] || '';
}

// ===== Dark Mode (الوضع الليلي) =====
function initTheme() {
    // تحقق من الإعداد المحفوظ أو إعدادات النظام
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(theme);
    
    // استمع لتغيير إعدادات النظام
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            setTheme(e.matches ? 'dark' : 'light');
        }
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

// Initialize theme on load
initTheme();
