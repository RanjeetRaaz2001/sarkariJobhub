// =========================================
// DETAILS PAGE RENDER SCRIPT (Auto Merge All Categories)
// =========================================

const params = new URLSearchParams(window.location.search);
const jobId = params.get("id");

// ==========================================
// STEP 1: Merge all category data files
// ==========================================
const mergedJobData = {};

// Purana jobDatabase (agar page-data.js load ho raha hai)
if (typeof jobDatabase !== "undefined") {
    Object.assign(mergedJobData, jobDatabase);
}

// Naye category-wise data files
if (typeof latestJobsData !== "undefined") {
    Object.assign(mergedJobData, latestJobsData);
}
if (typeof admitCardData !== "undefined") {
    Object.assign(mergedJobData, admitCardData);
}
if (typeof resultData !== "undefined") {
    Object.assign(mergedJobData, resultData);
}
if (typeof answerKeyData !== "undefined") {
    Object.assign(mergedJobData, answerKeyData);
}
if (typeof documentsData !== "undefined") {
    Object.assign(mergedJobData, documentsData);
}
if (typeof admissionData !== "undefined") {
    Object.assign(mergedJobData, admissionData);
}
if (typeof itiJobsData !== "undefined") {
    Object.assign(mergedJobData, itiJobsData);
}
if (typeof outsourcingData !== "undefined") {
    Object.assign(mergedJobData, outsourcingData);
}
if (typeof syllabusData !== "undefined") {
    Object.assign(mergedJobData, syllabusData);
}

// ==========================================
// STEP 2: Get data for current job ID
// ==========================================
const data = mergedJobData[jobId];
const container = document.getElementById("dynamic-content");

if (!jobId || !data) {
    if (container) {
        container.innerHTML = `
        <div class="sarkari-box">
            <h2 style="text-align:center; color:red;">Error: Job Details Not Found!</h2>
            <p style="text-align:center;">ID: <strong>${jobId || "None"}</strong> ka data nahi mila.</p>
            <p style="text-align:center;"><a href="index.html">Back to Home</a></p>
        </div>`;
    }
} else {
    document.title = data.title + " | SarkariJobAlert Hub";
    const shortTitle = data.shortName || data.title;

    let html = `
    <div class="sarkari-box">
        <div class="top-title">
            <h1>${data.title}</h1>
            <h3>${data.shortDetails || ""}</h3>
            <p>${data.websiteName || ""}</p>
        </div>

        ${data.intro ? `<div class="post-intro" style="padding:10px 15px; font-size:1.1rem; line-height:1.8; text-align:justify; border-bottom:1px solid #ddd; margin-bottom:15px;">${data.intro}</div>` : ''}

        <div class="split-row">
            <div class="split-col">
                <div class="sec-head bg-maroon">Important Dates</div>
                <ul class="sarkari-list">
                    ${(data.dates || []).map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>
            <div class="split-col">
                <div class="sec-head bg-maroon">Application Fee</div>
                <ul class="sarkari-list">
                    ${(data.fee || []).map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="split-row">
            <div class="split-col">
                <div class="sec-head bg-green">${data.ageTitle || shortTitle + ' : Age Limits As On 01 July 2026'}</div>
                <ul class="sarkari-list">
                    ${(data.ageLimit || []).map(a => `<li>${a}</li>`).join('')}
                </ul>
            </div>
            <div class="split-col">
                <div class="sec-head bg-orange">Total Post</div>
                <div class="total-post-box"><div class="big-post">${data.totalPost || ""}</div></div>
            </div>
        </div>
    `;

    // 1. Post Wise Vacancy
    if (data.postWise && data.postWise.length > 0) {
        html += `
        <div class="table-title"><span>${data.vacancyTitle || shortTitle + ' : Vacancy Details'}</span></div>
        <table class="sarkari-table">
            <tr><th style="width:60%;">Post Name</th><th>No. Of Posts</th></tr>
            ${data.postWise.map(p => `<tr><td>${p[0]}</td><td><strong>${p[1]}</strong></td></tr>`).join('')}
        </table>`;
    }

    // 2. Eligibility
    if (data.eligibilityTable && data.eligibilityTable.length > 0) {
        html += `
        <table class="sarkari-table" style="margin-top:15px;">
            <tr><th style="width:30%;">Post Name</th><th>Eligibility Criteria</th></tr>
            ${data.eligibilityTable.map(e => `<tr><td style="vertical-align:middle;">${e[0]}</td><td style="text-align:left;">${e[1]}</td></tr>`).join('')}
        </table>`;
    } else if (data.eligibility) {
        html += `
        <div class="table-title"><span>${shortTitle} : Vacancy & Eligibility Details</span></div>
        <table class="sarkari-table">
            <tr><th style="width:30%;">Post Name</th><th>Eligibility Criteria</th></tr>
            <tr>
                <td style="vertical-align:middle;">${data.postName || data.title}</td>
                <td style="text-align:left;">${data.eligibility}</td>
            </tr>
        </table>`;
    }

    // 3. PST
    if (data.pstMale && data.pstMale.length > 0 && data.pstFemale && data.pstFemale.length > 0) {
        html += `
        <div class="table-title"><span>${shortTitle} : Physical Standard Test (PST)</span></div>
        <table class="sarkari-table">
            <tr><td colspan="3" class="pst-head">For Male Candidates</td></tr>
            <tr><th>Category</th><th>Height</th><th>Chest</th></tr>
            ${data.pstMale.map(m => `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td></tr>`).join('')}
            <tr><td colspan="3" class="pst-head">For Female Candidates</td></tr>
            <tr><th>Category</th><th>Height</th><th>Min. Weight</th></tr>
            ${data.pstFemale.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td></tr>`).join('')}
        </table>`;
    }

    // 4. PET
    if (data.pet && data.pet.length > 0) {
        html += `
        <div class="table-title"><span>${shortTitle} : Physical Efficiency Test (PET)</span></div>
        <table class="sarkari-table">
            <tr><th>Category</th><th>Race Distance</th><th>Time Duration</th></tr>
            ${data.pet.map(p => `<tr><td>${p[0]}</td><td>${p[1]}</td><td>${p[2]}</td></tr>`).join('')}
        </table>`;
    }

    // 5. Custom Tables
    if (data.customTables && data.customTables.length > 0) {
        data.customTables.forEach(tbl => {
            html += `
            <div class="table-title"><span>${tbl.title}</span></div>
            <table class="sarkari-table">
                <tr>
                    ${tbl.headers.map((h, i) => `<th style="width:${tbl.widths ? tbl.widths[i] : 'auto'};">${h}</th>`).join('')}
                </tr>
                ${tbl.rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}
            </table>`;
        });
    }

    // 6. How to Fill
    if (data.howToFill && data.howToFill.length > 0) {
        html += `
        <div class="table-title"><span>How To Fill ${shortTitle} Online Form</span></div>
        <div style="border:1px solid #333; padding:10px;">
            <ul class="sarkari-list" style="padding-top:0; padding-bottom:0;">
                ${data.howToFill.map(h => `<li>${h}</li>`).join('')}
            </ul>
        </div><br>`;
    }

    // 7. Mode of Selection
    if (data.selection && data.selection.length > 0) {
        html += `
        <div class="table-title"><span>${shortTitle} : Mode Of Selection</span></div>
        <div style="border:1px solid #333; padding:10px;">
            <ul class="sarkari-list" style="padding-top:0; padding-bottom:0;">
                ${data.selection.map(s => `<li>${s}</li>`).join('')}
            </ul>
        </div><br>`;
    }

    // 8. Important Links (with NEW / activation note support)
    // if (data.importantLinks && data.importantLinks.length > 0) {
    //     html += `
    //     <table class="important-links-table">
    //         <tr><th colspan="2">SOME USEFUL IMPORTANT LINKS</th></tr>
    //         ${data.importantLinks.map(l => {
    //             const isNew = l[2] && l[2].toUpperCase() === "NEW";
    //             const label = isNew ? `${l[0]} (New)` : l[0];
    //             const noteHtml = l[2]
    //                 ? `<div style="color:#dc2626; font-size:0.85rem; font-weight:800; margin-top:4px;">${l[2]}</div>`
    //                 : '';
    //             return `
    //             <tr>
    //                 <td>${label}</td>
    //                 <td>
    //                     <a href="${l[1]}" target="_blank">Click Here</a>
    //                     ${noteHtml}
    //                 </td>
    //             </tr>`;
    //         }).join('')}
    //     </table><br>`;
    // }

        // 8. Important Links (with single or multiple links support)
    if (data.importantLinks && data.importantLinks.length > 0) {
        html += `
        <table class="important-links-table">
            <tr><th colspan="2">SOME USEFUL IMPORTANT LINKS</th></tr>
            ${data.importantLinks.map(l => {
                // Format 1: ["Label", "URL"]
                // Format 2: ["Label", "URL", "NEW"]
                // Format 3: ["Label", [["Text1","URL1"], ["Text2","URL2"], ...]]  (Multiple links)
                // Format 4: ["Label", [["Text1","URL1"], ...], "NEW"]

                let linkHtml = "";

                if (Array.isArray(l[1])) {
                    // Multiple links
                    linkHtml = l[1].map((item, idx) => {
                        return `<a href="${item[1]}" target="_blank">${item[0]}</a>`;
                    }).join(' | ');
                } else {
                    // Single link
                    linkHtml = `<a href="${l[1]}" target="_blank">Click Here</a>`;
                }

                const isNew = l[2] && l[2].toUpperCase() === "NEW";
                const label = isNew ? `${l[0]}` : l[0];
                const noteHtml = l[2]
                    ? `<div style="color:#dc2626; font-size:0.85rem; font-weight:800; margin-top:4px;">${l[2]}</div>`
                    : '';

                return `
                <tr>
                    <td>${label}</td>
                    <td>
                        ${linkHtml}
                        ${noteHtml}
                    </td>
                </tr>`;
            }).join('')}
        </table><br>`;
    }

    // 9. FAQ
    if (data.faq && data.faq.length > 0) {
        html += `
        <div class="table-title"><span>${shortTitle} : Important Question</span></div>
        <table class="faq-table">
            ${data.faq.map(f => `
                <tr>
                    <td style="text-align:left; padding:12px; line-height:1.7;">
                        <div style="margin-bottom:4px;">• <strong>${f[0]}</strong></div>
                        <div>• <strong>${f[1]}</strong></div>
                    </td>
                </tr>
            `).join('')}
        </table>`;
    }

    html += `</div>`;
    container.innerHTML = html;
}

// ==========================================
// NAVBAR "MORE" DROPDOWN TOGGLE (Details Page)
// ==========================================
function toggleDropdown(event) {
    event.preventDefault();
    event.stopPropagation();
    const parent = event.currentTarget.parentElement;
    
    document.querySelectorAll('.dropdown.open').forEach(d => {
        if (d !== parent) d.classList.remove('open');
    });

    parent.classList.toggle('open');
}

document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown.open').forEach(d => {
            d.classList.remove('open');
        });
    }
});

document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.dropdown.open').forEach(d => {
            d.classList.remove('open');
        });
    });
});