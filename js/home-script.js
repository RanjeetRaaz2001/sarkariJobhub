// =========================================
// RENDER HOME SECTION WITH LIMIT 15
// =========================================
function renderHomeSection(dataKey, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !homeData[dataKey]) return;

    let html = '';
    // Sirf 15 links dikhein
    homeData[dataKey].slice(0, 15).forEach(item => {
        html += `<li><a href="${item.link}">${item.title}</a></li>`;
    });
    container.innerHTML = html;
}

// =========================================
// ATTACH VIEW MORE BUTTON LINKS
// =========================================
function setupViewMoreButtons() {
    const mapping = {
        "results-list": "results",
        "admit-list": "admitCards",
        "jobs-list": "latestJobs",
        "answerkey-list": "answerKey",
        "documents-list": "documents",
        "admission-list": "admission",
        "iti-list": "itiJobs",
        "outsourcing-list": "outsourcingJobs",
        "syllabus-list": "syllabus"
    };

    Object.keys(mapping).forEach(listId => {
        const ul = document.getElementById(listId);
        if (!ul) return;
        const card = ul.closest('.card');
        const btn = card?.querySelector('.view-more');
        if (btn) {
            btn.addEventListener('click', () => {
                window.location.href = `view-more.html?cat=${mapping[listId]}`;
            });
        }
    });
}

// Page Load
window.addEventListener("DOMContentLoaded", () => {
    renderHomeSection("results", "results-list");
    renderHomeSection("admitCards", "admit-list");
    renderHomeSection("latestJobs", "jobs-list");
    renderHomeSection("answerKey", "answerkey-list");
    renderHomeSection("documents", "documents-list");
    renderHomeSection("admission", "admission-list");
    renderHomeSection("itiJobs", "iti-list");
    renderHomeSection("outsourcingJobs", "outsourcing-list");
    renderHomeSection("syllabus", "syllabus-list");
    
    setupViewMoreButtons();
});


// function renderHomeSection(dataKey, containerId) {
//     const container = document.getElementById(containerId);
//     if (!container || !homeData[dataKey]) return;

//     let html = '';
//     homeData[dataKey].forEach(item => {
//         html += `<li><a href="${item.link}">${item.title}</a></li>`;
//     });
//     container.innerHTML = html;
// }

window.addEventListener("DOMContentLoaded", () => {
    renderHomeSection("results", "results-list");
    renderHomeSection("admitCards", "admit-list");
    renderHomeSection("latestJobs", "jobs-list");
    renderHomeSection("answerKey", "answerkey-list");
    renderHomeSection("documents", "documents-list");
    renderHomeSection("admission", "admission-list");
    renderHomeSection("itiJobs", "iti-list");
    renderHomeSection("outsourcingJobs", "outsourcing-list");
    renderHomeSection("syllabus", "syllabus-list");
});

// =========================================
// LIVE SEARCH FUNCTIONALITY
// =========================================

// Saare sections ka combined list banayein
function getAllJobs() {
    let allJobs = [];
    const sections = [
        { key: "results", label: "Result" },
        { key: "admitCards", label: "Admit Card" },
        { key: "latestJobs", label: "Latest Job" },
        { key: "answerKey", label: "Answer Key" },
        { key: "documents", label: "Documents" },
        { key: "admission", label: "Admission" },
        { key: "itiJobs", label: "10th/ITI Job" },
        { key: "outsourcingJobs", label: "Outsourcing Job" },
        { key: "syllabus", label: "Syllabus" }
    ];

    sections.forEach(sec => {
        if (homeData[sec.key]) {
            homeData[sec.key].forEach(item => {
                allJobs.push({
                    title: item.title,
                    link: item.link,
                    category: sec.label
                });
            });
        }
    });
    return allJobs;
}

// Modal Open/Close
function toggleSearch() {
    const modal = document.getElementById("searchModal");
    modal.classList.toggle("active");
    if (modal.classList.contains("active")) {
        document.getElementById("searchInput").focus();
        liveSearch(); // clear/show all on open
    }
}

// Live Search Filter
function liveSearch() {
    const query = document.getElementById("searchInput").value.toLowerCase().trim();
    const resultsList = document.getElementById("searchResults");
    const allJobs = getAllJobs();

    let filtered = query === ""
        ? allJobs
        : allJobs.filter(job => job.title.toLowerCase().includes(query));

    // Duplicate remove karein (same link wale)
    const uniqueFiltered = [];
    const seenLinks = new Set();
    filtered.forEach(job => {
        if (!seenLinks.has(job.link)) {
            seenLinks.add(job.link);
            uniqueFiltered.push(job);
        }
    });

    if (uniqueFiltered.length === 0) {
        resultsList.innerHTML = `<li class="no-result">Koi result nahi mila "${query}" ke liye.</li>`;
        return;
    }

    let html = '';
    uniqueFiltered.slice(0, 15).forEach(job => {
        html += `<li><a href="${job.link}"><span style="color:#6b7280; font-size:0.8rem; margin-right:8px;">[${job.category}]</span> ${job.title}</a></li>`;
    });
    resultsList.innerHTML = html;
}

// Escape key se modal close
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        const modal = document.getElementById("searchModal");
        if (modal) modal.classList.remove("active");
    }
});

// Modal ke bahar click karne par close
document.getElementById("searchModal")?.addEventListener("click", function(e) {
    if (e.target === this) {
        this.classList.remove("active");
    }
});

// =========================================
// VISITED / CLICKED LINK TRACKING
// =========================================

// 1. Click hone par link ko visited mark karein (localStorage me save)
function markAsVisited(linkElement) {
    const href = linkElement.getAttribute("href");
    if (!href || href === "#") return;

    // LocalStorage se visited list nikalein
    let visitedLinks = JSON.parse(localStorage.getItem("visitedLinks")) || [];
    
    // Agar pehle se nahi hai toh add karein
    if (!visitedLinks.includes(href)) {
        visitedLinks.push(href);
        localStorage.setItem("visitedLinks", JSON.stringify(visitedLinks));
    }
}

// 2. Page load hone par pehle se visited links ko highlight karein
function applyVisitedStyles() {
    let visitedLinks = JSON.parse(localStorage.getItem("visitedLinks")) || [];
    
    document.querySelectorAll(".card-list li a").forEach(link => {
        const href = link.getAttribute("href");
        if (visitedLinks.includes(href)) {
            link.classList.add("visited-link");
        }

        // Click event attach karein
        link.addEventListener("click", function() {
            markAsVisited(this);
            this.classList.add("visited-link"); // Turant color change dikhe
        });
    });
}

// Render hone ke baad visited styles apply karein
window.addEventListener("load", () => {
    setTimeout(applyVisitedStyles, 100); // Data render hone ka thoda wait
});

// =========================================
// NAVBAR "MORE" DROPDOWN TOGGLE
// =========================================
function toggleDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    const parent = event.currentTarget.parentElement;
    
    // Baaki open dropdowns close karein
    document.querySelectorAll('.dropdown.open').forEach(d => {
        if (d !== parent) d.classList.remove('open');
    });

    parent.classList.toggle('open');
}

// Bahar kahin bhi click karne par dropdown close ho jaye
document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.open').forEach(d => {
            d.classList.remove('open');
        });
    }
});

// Dropdown ke andar kisi link par click karein toh menu close ho jaye
document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.dropdown.open').forEach(d => {
            d.classList.remove('open');
        });
    });
});