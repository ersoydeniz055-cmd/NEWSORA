
// =================================
// NEWSORA - JAVASCRIPT
// =================================

// DEMO HABER VERİLERİ
// Bunlar gerçek zamanlı haberler değil, tasarım için örnek içeriklerdir.

const newsData = [
    {
        id: 1,
        category: "teknoloji",
        categoryName: "TEKNOLOJİ",
        title: "Yapay zeka teknolojileri dijital dünyanın geleceğini değiştiriyor",
        description: "Yapay zeka alanındaki gelişmeler, eğitimden sağlığa kadar birçok sektörde yeni fırsatlar ve dönüşümler oluşturuyor.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
        date: "Örnek içerik",
        popular: true
    },
    {
        id: 2,
        category: "spor",
        categoryName: "SPOR",
        title: "Futbol dünyasında yeni sezon heyecanı devam ediyor",
        description: "Kulüpler yeni sezon hazırlıklarını sürdürürken taraftarlar da takımlarının performansını yakından takip ediyor.",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=900",
        date: "Örnek içerik",
        popular: true
    },
    {
        id: 3,
        category: "dunya",
        categoryName: "DÜNYA",
        title: "Dünya genelinde sürdürülebilir şehir projeleri yaygınlaşıyor",
        description: "Akıllı ulaşım, yeşil alanlar ve yenilenebilir enerji sistemleri modern şehirlerin öncelikleri arasında yer alıyor.",
        image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900",
        date: "Örnek içerik",
        popular: true
    },
    {
        id: 4,
        category: "bilim",
        categoryName: "BİLİM",
        title: "Uzay araştırmalarında yeni keşifler bilim dünyasını heyecanlandırıyor",
        description: "Uzay araştırmaları, evrenin oluşumu ve gezegenlerin özellikleri hakkında yeni bilgiler sunmaya devam ediyor.",
        image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=900",
        date: "Örnek içerik",
        popular: false
    },
    {
        id: 5,
        category: "ekonomi",
        categoryName: "EKONOMİ",
        title: "Dijital ekonomi ve teknoloji yatırımları büyümeye devam ediyor",
        description: "Dijitalleşme, girişimcilik ve yeni nesil iş modelleri küresel ekonominin önemli gündem maddeleri arasında.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
        date: "Örnek içerik",
        popular: false
    },
    {
        id: 6,
        category: "gundem",
        categoryName: "GÜNDEM",
        title: "Yeni nesil ulaşım çözümleri şehir yaşamını dönüştürüyor",
        description: "Elektrikli araçlar ve akıllı ulaşım sistemleri şehirlerdeki hareketliliğe farklı bir yaklaşım kazandırıyor.",
        image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=900",
        date: "Örnek içerik",
        popular: false
    }
];


// HTML ELEMENTLERİ

const newsGrid = document.getElementById("newsGrid");
const categoryList = document.getElementById("categoryList");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");

const savedToggle = document.getElementById("savedToggle");
const savedCount = document.getElementById("savedCount");

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const modal = document.getElementById("articleModal");
const toast = document.getElementById("toast");

let activeCategory = "all";
let showingSaved = false;
let savedNews = JSON.parse(localStorage.getItem("newsoraSaved") || "[]");


// TARİH

function updateDate() {
    const date = new Date();

    document.getElementById("currentDate").textContent =
        date.toLocaleDateString("tr-TR", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
}

updateDate();


// BİLDİRİM

let toastTimer;

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


// HABERLERİ GÖSTER

function renderNews() {

    const searchText = searchInput.value
        .toLocaleLowerCase("tr-TR")
        .trim();

    let filteredNews = newsData.filter(news => {

        const matchesCategory =
            activeCategory === "all" ||
            news.category === activeCategory;

        const matchesSearch =
            news.title.toLocaleLowerCase("tr-TR").includes(searchText) ||
            news.description.toLocaleLowerCase("tr-TR").includes(searchText) ||
            news.categoryName.toLocaleLowerCase("tr-TR").includes(searchText);

        const matchesSaved =
            !showingSaved || savedNews.includes(news.id);

        return matchesCategory && matchesSearch && matchesSaved;
    });

    newsGrid.innerHTML = "";

    emptyState.classList.toggle("hidden", filteredNews.length !== 0);

    filteredNews.forEach((news, index) => {

        const isSaved = savedNews.includes(news.id);

        const card = document.createElement("article");
        card.className = "news-card";
        card.style.animationDelay = `${index * 0.08}s`;

        card.innerHTML = `
            <div class="news-image" data-open="${news.id}">
                <img src="${news.image}" alt="${news.title}" loading="lazy">
                <span class="news-category">${news.categoryName}</span>
            </div>

            <div class="news-info">

                <div class="news-meta">
                    <span>NEWSORA EDITORIAL</span>
                    <span>${news.date}</span>
                </div>

                <h3 data-open="${news.id}">${news.title}</h3>

                <p>${news.description}</p>

                <div class="news-card-footer">
                    <button class="read-more" data-open="${news.id}">
                        Haberi oku →
                    </button>

                    <button
                        class="save-news ${isSaved ? "saved" : ""}"
                        data-save="${news.id}"
                        aria-label="Haberi kaydet"
                        aria-pressed="${isSaved}"
                    >
                        ${isSaved ? "♥" : "♡"}
                    </button>
                </div>

            </div>
        `;

        newsGrid.appendChild(card);
    });

    updateSavedCount();
}


// KATEGORİ FİLTRELEME

categoryList.addEventListener("click", (event) => {

    const button = event.target.closest(".category-btn");

    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.category;
    showingSaved = false;

    savedToggle.classList.remove("active");

    renderNews();
});


// ARAMA

searchInput.addEventListener("input", renderNews);


// HABER DETAYI VE KAYDETME

newsGrid.addEventListener("click", (event) => {

    const saveButton = event.target.closest("[data-save]");
    const openButton = event.target.closest("[data-open]");

    if (saveButton) {
        toggleSaved(Number(saveButton.dataset.save));
        return;
    }

    if (openButton) {
        openArticle(Number(openButton.dataset.open));
    }
});


// HABER DETAY MODALI

function openArticle(id) {

    const news = newsData.find(item => item.id === id);

    if (!news) return;

    document.getElementById("modalImage").src = news.image;
    document.getElementById("modalImage").alt = news.title;

    document.getElementById("modalCategory").textContent =
        news.categoryName;

    document.getElementById("modalTitle").textContent =
        news.title;

    document.getElementById("modalDescription").textContent =
        news.description;

    document.getElementById("modalDate").textContent =
        "NEWSORA • " + news.date;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeModal();
    }
});


// HABER KAYDETME

function toggleSaved(id) {

    if (savedNews.includes(id)) {

        savedNews = savedNews.filter(item => item !== id);
        showToast("Haber kaydedilenlerden çıkarıldı.");

    } else {

        savedNews.push(id);
        showToast("Haber kaydedildi!");

    }

    localStorage.setItem("newsoraSaved", JSON.stringify(savedNews));

    renderNews();
}

function updateSavedCount() {
    savedCount.textContent = savedNews.length;
}


// KAYDEDİLEN HABERLER

savedToggle.addEventListener("click", () => {

    showingSaved = !showingSaved;

    activeCategory = "all";
    searchInput.value = "";

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.category === "all");
    });

    renderNews();

    if (showingSaved) {
        showToast("Kaydettiğin haberler gösteriliyor.");
        document.getElementById("latest").scrollIntoView();
    } else {
        showToast("Tüm haberler gösteriliyor.");
    }
});


// DARK / LIGHT MODE

const savedTheme = localStorage.getItem("newsoraTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "newsoraTheme",
        isLight ? "light" : "dark"
    );

});


// MOBİL MENÜ

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("open");

    menuToggle.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
});

navLinks.addEventListener("click", (event) => {

    if (event.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuToggle.textContent = "☰";
    }

});


// POPÜLER HABERLER

function renderPopular() {

    const popularList = document.getElementById("popularList");

    const popularNews = newsData.filter(news => news.popular);

    popularList.innerHTML = "";

    popularNews.forEach((news, index) => {

        const item = document.createElement("div");

        item.className = "popular-item";

        item.innerHTML = `
            <span class="popular-number">0${index + 1}</span>
            <h3>${news.title}</h3>
        `;

        item.addEventListener("click", () => {
            openArticle(news.id);
        });

        popularList.appendChild(item);
    });
}


// BÜLTEN FORMU

document.getElementById("newsletterForm").addEventListener("submit", (event) => {

    event.preventDefault();

    const email = document.getElementById("emailInput");

    if (!email.checkValidity()) {
        email.reportValidity();
        return;
    }

    showToast("Demo sürümünde abonelik kaydedilmiyor.");
    email.value = "";

});


// İLK YÜKLEME

renderNews();
renderPopular();
updateSavedCount();

console.log("NEWSORA başarıyla yüklendi!");
