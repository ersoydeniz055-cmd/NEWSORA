
const categoryData = {
    gundem: {
        title: "Gündem",
        description: "Türkiye'den güncel gelişmeler ve gündemin öne çıkan başlıkları.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400",
        news: [
            ["Türkiye'de şehir yaşamını değiştiren yeni projeler", "Büyükşehirlerde ulaşım ve altyapı çalışmaları gündemdeki yerini koruyor.", "photo-1519501025264-65ba15a82390"],
            ["Eğitim dünyasında dijital dönüşüm hız kazanıyor", "Okullarda teknoloji destekli eğitim uygulamaları yaygınlaşıyor.", "photo-1509062522246-3755977927d7"],
            ["Şehirlerde çevre ve sürdürülebilirlik çalışmaları", "Yerel yönetimler çevre dostu projelere ağırlık veriyor.", "photo-1470071459604-3b5ec3a7fe05"],
            ["Türkiye'de girişimcilik ekosistemi gelişiyor", "Yeni girişimler ve teknoloji projeleri dikkat çekiyor.", "photo-1552664730-d307ca884978"]
        ]
    },

    teknoloji: {
        title: "Teknoloji",
        description: "Yapay zeka, yazılım, bilgisayar ve geleceğin teknolojileri.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400",
        news: [
            ["Yapay zeka günlük hayatın her alanına giriyor", "Yeni nesil yapay zeka araçları çalışma ve öğrenme alışkanlıklarını değiştiriyor.", "photo-1677442136019-21780ecad995"],
            ["Yeni nesil bilgisayar teknolojileri dikkat çekiyor", "Donanım dünyasındaki gelişmeler performans sınırlarını yeniden belirliyor.", "photo-1498050108023-c5249f4df085"],
            ["Robotik teknolojilerde yeni dönem", "Otonom robotlar farklı sektörlerde daha fazla kullanılmaya başlanıyor.", "photo-1485827404703-89b55fcc595e"],
            ["Siber güvenlik dijital dünyanın önceliği oluyor", "Kişisel verilerin korunması ve güvenli internet kullanımı önem kazanıyor.", "photo-1550751827-4bd374c3f58b"]
        ]
    },

    spor: {
        title: "Spor",
        description: "Futbol, basketbol ve tüm spor dünyasından gelişmeler.",
        image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1400",
        news: [
            ["Avrupa futbolunda sezon heyecanı sürüyor", "Takımlar lig ve kupa mücadelelerinde önemli karşılaşmalara hazırlanıyor.", "photo-1522778119026-d647f0596c20"],
            ["Basketbolda yeni sezon mücadeleleri devam ediyor", "Kulüpler sezon hedefleri doğrultusunda çalışmalarını sürdürüyor.", "photo-1546519638-68e109498ffc"],
            ["Futbolda genç yetenekler ön plana çıkıyor", "Genç oyuncular performanslarıyla futbol dünyasının dikkatini çekiyor.", "photo-1574629810360-7efbbe195018"],
            ["Uluslararası spor organizasyonlarına ilgi artıyor", "Dünya genelinde spor organizasyonları geniş kitleleri bir araya getiriyor.", "photo-1461896836934-ffe607ba8211"]
        ]
    },

    dunya: {
        title: "Dünya",
        description: "Uluslararası gelişmeler, ülkeler ve küresel gündem.",
        image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=1400",
        news: [
            ["Dünyada yenilenebilir enerji yatırımları artıyor", "Ülkeler temiz enerji kaynaklarına yönelik projelerini genişletiyor.", "photo-1473341304170-971dccb5ac1e"],
            ["Küresel ulaşım ağlarında yeni gelişmeler", "Ülkeler arası bağlantıyı güçlendiren ulaşım projeleri öne çıkıyor.", "photo-1480714378408-67cf0d13bc1b"],
            ["Dünya şehirlerinde akıllı şehir uygulamaları", "Teknoloji destekli kent yönetimi yeni çözümler sunuyor.", "photo-1511818966892-d7d671e672a2"],
            ["Kültür ve sanat etkinlikleri uluslararası ilgi görüyor", "Farklı ülkelerden sanatçılar ortak organizasyonlarda buluşuyor.", "photo-1513364776144-60967b0f800f"]
        ]
    },

    bilim: {
        title: "Bilim",
        description: "Uzay, keşifler, araştırmalar ve bilimsel gelişmeler.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400",
        news: [
            ["Uzay araştırmaları yeni sorulara cevap arıyor", "Bilim insanları evrenin oluşumu ve yapısını araştırmayı sürdürüyor.", "photo-1446776811953-b23d57bd21aa"],
            ["Deniz araştırmalarında yeni teknolojiler kullanılıyor", "Okyanusların incelenmesinde gelişmiş araştırma sistemleri öne çıkıyor.", "photo-1518837695005-2083093ee35b"],
            ["Bilim dünyasında laboratuvar teknolojileri gelişiyor", "Yeni araştırma araçları deneylerin kapsamını genişletiyor.", "photo-1532094349884-543bc11b234d"],
            ["İklim araştırmaları küresel gündemde", "Bilim insanları çevresel değişimleri daha yakından inceliyor.", "photo-1470071459604-3b5ec3a7fe05"]
        ]
    },

    ekonomi: {
        title: "Ekonomi",
        description: "Finans, piyasalar, iş dünyası ve ekonomik gelişmeler.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400",
        news: [
            ["Dijital ekonomi iş dünyasını dönüştürüyor", "Yeni iş modelleri ve çevrim içi hizmetler ekonomik yapıyı etkiliyor.", "photo-1460925895917-afdab827c52f"],
            ["Girişimcilik ve teknoloji yatırımları gündemde", "Yeni projeler yatırımcıların ilgisini çekmeye devam ediyor.", "photo-1486406146926-c627a92ad1ab"],
            ["E-ticaret sektöründe yeni uygulamalar", "Dijital alışveriş platformları kullanıcı deneyimini geliştirmeye odaklanıyor.", "photo-1556742049-0cfed4f6a45d"],
            ["Küresel iş dünyasında dönüşüm sürüyor", "Şirketler dijitalleşme ve yeni çalışma modellerine uyum sağlıyor.", "photo-1497366811353-6870744d04b2"]
        ]
    }
};


// URL'DEN KATEGORİYİ AL

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category") || "all";

const categoryKeys = Object.keys(categoryData);

const isAll = selectedCategory === "all";
const currentCategory = categoryData[selectedCategory];

const pageTitle = document.getElementById("categoryTitle");
const pageDescription = document.getElementById("categoryDescription");
const categoryCover = document.getElementById("categoryCover");
const categoryNews = document.getElementById("categoryNews");
const categoryTotal = document.getElementById("categoryTotal");
const categorySearch = document.getElementById("categorySearch");
const categoryEmpty = document.getElementById("categoryEmpty");
const pagination = document.getElementById("pagination");


// TÜM HABERLERİ BİRLEŞTİR

let allNews = [];

categoryKeys.forEach(key => {
    categoryData[key].news.forEach((item, index) => {
        allNews.push({
            id: key + "-" + index,
            category: key,
            categoryName: categoryData[key].title,
            title: item[0],
            description: item[1],
            image: item[2],
            date: "Demo içerik"
        });
    });
});


// KATEGORİYİ HAZIRLA

const selectedNews = isAll
    ? allNews
    : currentCategory
        ? allNews.filter(news => news.category === selectedCategory)
        : [];

const selectedInfo = isAll
    ? {
        title: "Tüm Haberler",
        description: "Bütün kategorilerden güncel haberler NEWSORA'da.",
        image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=1400"
    }
    : currentCategory;

if (!selectedInfo) {
    window.location.replace("index.html");
} else {
    document.title = selectedInfo.title + " | NEWSORA";
    pageTitle.textContent = selectedInfo.title;
    pageDescription.textContent = selectedInfo.description;
    categoryCover.style.backgroundImage = `url("${selectedInfo.image}")`;
}


// SAYFALAMA

const perPage = 8;
let currentPage = 1;
let filteredNews = [...selectedNews];

function renderCategoryNews() {

    const totalPages = Math.ceil(filteredNews.length / perPage);

    if (currentPage > totalPages && totalPages > 0) {
        currentPage = totalPages;
    }

    const start = (currentPage - 1) * perPage;
    const visibleNews = filteredNews.slice(start, start + perPage);

    categoryTotal.textContent =
        filteredNews.length + " haber bulundu";

    categoryNews.innerHTML = "";

    categoryEmpty.classList.toggle(
        "hidden",
        filteredNews.length !== 0
    );

    visibleNews.forEach((news, index) => {

        const card = document.createElement("article");
        card.className = "news-card";
        card.style.animationDelay = `${index * 0.05}s`;

        card.innerHTML = `
            <div class="news-image" data-open="${news.id}">
                <img
                    src="https://images.unsplash.com/${news.image}?auto=format&fit=crop&w=900&q=80"
                    alt="${news.title}"
                    loading="lazy"
                >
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
                    <span class="eyebrow">NEWSORA</span>
                </div>
            </div>
        `;

        categoryNews.appendChild(card);
    });

    renderPagination(totalPages);
}


// SAYFA NUMARALARI

function renderPagination(totalPages) {

    pagination.innerHTML = "";

    if (totalPages <= 1) return;

    const prev = document.createElement("button");
    prev.textContent = "←";
    prev.disabled = currentPage === 1;
    prev.addEventListener("click", () => changePage(currentPage - 1));
    pagination.appendChild(prev);

    for (let i = 1; i <= totalPages; i++) {
        const button = document.createElement("button");

        button.textContent = i;
        button.classList.toggle("active", currentPage === i);

        button.addEventListener("click", () => changePage(i));

        pagination.appendChild(button);
    }

    const next = document.createElement("button");
    next.textContent = "→";
    next.disabled = currentPage === totalPages;
    next.addEventListener("click", () => changePage(currentPage + 1));
    pagination.appendChild(next);
}

function changePage(page) {
    currentPage = page;
    renderCategoryNews();

    document.querySelector(".category-main").scrollIntoView({
        behavior: "smooth"
    });
}


// ARAMA

categorySearch.addEventListener("input", () => {

    const search = categorySearch.value
        .toLocaleLowerCase("tr-TR")
        .trim();

    filteredNews = selectedNews.filter(news =>
        news.title.toLocaleLowerCase("tr-TR").includes(search) ||
        news.description.toLocaleLowerCase("tr-TR").includes(search)
    );

    currentPage = 1;
    renderCategoryNews();
});


// HABER DETAYI

const modal = document.getElementById("articleModal");

categoryNews.addEventListener("click", event => {

    const button = event.target.closest("[data-open]");

    if (!button) return;

    const news = selectedNews.find(
        item => item.id === button.dataset.open
    );

    if (!news) return;

    document.getElementById("modalImage").src =
        `https://images.unsplash.com/${news.image}?auto=format&fit=crop&w=1000&q=85`;

    document.getElementById("modalImage").alt = news.title;
    document.getElementById("modalCategory").textContent = news.categoryName;
    document.getElementById("modalTitle").textContent = news.title;
    document.getElementById("modalDescription").textContent = news.description;
    document.getElementById("modalDate").textContent = "NEWSORA • " + news.date;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
});

function closeModal() {
    modal.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});


// TEMA

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("newsoraTheme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    const light = document.body.classList.contains("light-mode");

    localStorage.setItem("newsoraTheme", light ? "light" : "dark");
    themeToggle.textContent = light ? "☾" : "☀";
});


// MOBİL MENÜ

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
});


// BAŞLAT

if (selectedInfo) {
    renderCategoryNews();
}
