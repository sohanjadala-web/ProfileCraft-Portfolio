// CO4: DOM Manipulation - Page navigation using classList
// CO3: JavaScript Fundamentals - Functions
function goPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function goRole() {
    goPage('rolePage');
}


// CO3: JavaScript Fundamentals - Variable declaration with let
let selectedRole = "";

// CO4: DOM & Events - Role selection with dynamic style changes
function selectRole(role) {
    selectedRole = role;
    document.getElementById("rolePage").classList.remove("active")
    document.getElementById("templatePage").classList.add("active")

    const githubGroup = document.getElementById("github-group");
    if (githubGroup) {
        githubGroup.style.display = 'block';
    }
}


let selectedTemplate = "";

// CO4: DOM & Events - Template selection with event handling
function chooseTemplate(templateName) {
    selectedTemplate = templateName;

    document.querySelectorAll('.template-card').forEach(card => {
        card.style.borderColor = 'var(--border)';
        card.style.boxShadow = 'var(--shadow)';
    });

    if (event && event.currentTarget) {
        event.currentTarget.style.borderColor = 'var(--primary)';
        event.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)';
    }

    document.getElementById("templatePage").classList.remove("active")
    document.getElementById("editorPage").classList.add("active")
}

// CO4: DOM & Events - Filter button click event listeners
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = function () {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    };
});


// CO4: DOM Manipulation - Tab switching with classList toggle
function switchEditorTab(tabId) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));

    event.currentTarget.classList.add('active');
    document.getElementById('tab-' + tabId).classList.add('active');
}

// CO3: Objects & Arrays - Project data stored as array of objects
let projects = [
    {
        title: "E-Commerce Platform",
        desc: "Built a full-stack e-commerce app with real-time inventory.",
        stack: "React, Node.js, MongoDB",
        link: "https://github.com"
    }
];

// CO3: Functions - CRUD operations for project management
// CO3: Array methods - push, splice for dynamic data
function addProject() {
    projects.push({ title: "", desc: "", stack: "", link: "" });
    renderProjectInputs();
    updatePreview();
}
function deleteProject(index) {
    projects.splice(index, 1);
    renderProjectInputs();
    updatePreview();
}
function updateProjectData(index, field, value) {
    projects[index][field] = value;
    updatePreview();
}

// CO4: DOM Manipulation - Dynamic HTML generation with template literals
// CO3: Arrow functions - forEach with callback
function renderProjectInputs() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    let html = "";
    projects.forEach((proj, index) => {
        html += `
            <div class="project-editor-card">
                <div class="project-card-header">
                    <span class="project-label">PROJECT ${index + 1}</span>
                    <button class="btn-delete-project" onclick="deleteProject(${index})">🗑️</button>
                </div>
                <div class="input-group">
                    <label>Title</label>
                    <input value="${proj.title}" placeholder="Project Title" oninput="updateProjectData(${index}, 'title', this.value)">
                </div>
                <div class="input-group">
                    <label>Description</label>
                    <textarea placeholder="Built a full-stack app..." oninput="updateProjectData(${index}, 'desc', this.value)">${proj.desc}</textarea>
                </div>
                <div class="input-group">
                    <label>Tech Stack</label>
                    <input value="${proj.stack}" placeholder="React, Node.js..." oninput="updateProjectData(${index}, 'stack', this.value)">
                </div>
                <div class="input-group">
                    <label>Link</label>
                    <input value="${proj.link}" placeholder="https://..." oninput="updateProjectData(${index}, 'link', this.value)">
                </div>
            </div>`;
    });
    container.innerHTML = html;
}

// CO3: Objects & Arrays - Experience and education data structures
let experience = [
    {
        title: "Senior Developer",
        company: "TechCorp",
        duration: "2022 - Present",
        desc: "Leading the frontend team and architecting scalable solutions."
    }
];

let education = [
    {
        degree: "B.S. Computer Science",
        school: "UC Berkeley",
        year: "2020"
    }
];

// CO3: Functions - Experience CRUD operations
// CO4: DOM Manipulation - Dynamic experience card rendering
function addExperience() {
    experience.push({ title: "", company: "", duration: "", desc: "" });
    renderExperienceInputs();
    updatePreview();
}
function deleteExperience(index) {
    experience.splice(index, 1);
    renderExperienceInputs();
    updatePreview();
}
function updateExperienceData(index, field, value) {
    experience[index][field] = value;
    updatePreview();
}
function renderExperienceInputs() {
    const container = document.getElementById('experience-container');
    if (!container) return;
    let html = "";
    experience.forEach((exp, index) => {
        html += `
            <div class="project-editor-card">
                <div class="project-card-header">
                    <span class="project-label">EXPERIENCE ${index + 1}</span>
                    <button class="btn-delete-project" onclick="deleteExperience(${index})">🗑️</button>
                </div>
                <div class="input-group">
                    <label>Job Title</label>
                    <input value="${exp.title}" placeholder="Senior Developer" oninput="updateExperienceData(${index}, 'title', this.value)">
                </div>
                <div class="input-group">
                    <label>Company</label>
                    <input value="${exp.company}" placeholder="TechCorp" oninput="updateExperienceData(${index}, 'company', this.value)">
                </div>
                <div class="input-group">
                    <label>Duration</label>
                    <input value="${exp.duration}" placeholder="2022 - Present" oninput="updateExperienceData(${index}, 'duration', this.value)">
                </div>
                <div class="input-group">
                    <label>Description</label>
                    <textarea placeholder="Tell us about your role..." oninput="updateExperienceData(${index}, 'desc', this.value)">${exp.desc}</textarea>
                </div>
            </div>`;
    });
    container.innerHTML = html;
}

// CO3: Functions - Education CRUD operations
// CO4: DOM Manipulation - Dynamic education card rendering
function addEducation() {
    education.push({ degree: "", school: "", year: "" });
    renderEducationInputs();
    updatePreview();
}
function deleteEducation(index) {
    education.splice(index, 1);
    renderEducationInputs();
    updatePreview();
}
function updateEducationData(index, field, value) {
    education[index][field] = value;
    updatePreview();
}
function renderEducationInputs() {
    const container = document.getElementById('education-container');
    if (!container) return;
    let html = "";
    education.forEach((edu, index) => {
        html += `
            <div class="project-editor-card">
                <div class="project-card-header">
                    <span class="project-label">EDUCATION ${index + 1}</span>
                    <button class="btn-delete-project" onclick="deleteEducation(${index})">🗑️</button>
                </div>
                <div class="input-group">
                    <label>Degree</label>
                    <input value="${edu.degree}" placeholder="B.S. Computer Science" oninput="updateEducationData(${index}, 'degree', this.value)">
                </div>
                <div class="input-group">
                    <label>School</label>
                    <input value="${edu.school}" placeholder="University Name" oninput="updateEducationData(${index}, 'school', this.value)">
                </div>
                <div class="input-group">
                    <label>Year</label>
                    <input value="${edu.year}" placeholder="2020" oninput="updateEducationData(${index}, 'year', this.value)">
                </div>
            </div>`;
    });
    container.innerHTML = html;
}

// CO3: Objects - SVG icon data stored as object properties
// CO5: Advanced Web Development - Inline SVG for scalable icons
const socialIcons = {
    github: `<svg viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    twitter: `<svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>`,
    email: `<svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`
};

// CO4: DOM Manipulation - Live preview update function
// CO5: Form validation with JavaScript - Reading form inputs dynamically
// CO3: Basic expressions and operators - String operations, conditionals
function updatePreview() {
    // CO4: DOM & Events - getElementById for value retrieval
    const name = document.getElementById("name").value || "Alex Johnson";
    const title = document.getElementById("title").value || "Full Stack Developer";
    const bio = document.getElementById("bio").value || "Passionate developer with 4+ years of experience building scalable web applications. I love turning complex problems into elegant, user-friendly solutions.";
    const location = document.getElementById("location").value || "San Francisco, CA";

    const pName = document.getElementById("p-name");
    if (pName) pName.innerText = name;

    const pTitle = document.getElementById("p-title");
    if (pTitle) pTitle.innerText = title;

    const pBio = document.getElementById("p-bio");
    if (pBio) pBio.innerText = bio;

    const pEmail = document.getElementById("p-email");
    const emailInput = document.getElementById("email-input")?.value || "alex@example.com";
    if (pEmail) pEmail.innerText = emailInput;

    const pPhone = document.getElementById("p-phone");
    const phoneValue = document.getElementById("phone-input")?.value;
    if (pPhone) pPhone.innerText = phoneValue ? `📞 ${phoneValue}` : "";

    // CO4: DOM Manipulation - Social links preview with dynamic href
    const githubUrl = document.getElementById("github-input")?.value || "";
    const linkedinUrl = document.getElementById("linkedin-input")?.value || "";
    const emailValue = document.getElementById("email-input")?.value || "";

    const buildSocialHtml = () => {
        let html = "";
        html += `<a href="${githubUrl || '#'}" target="_blank" class="social-icon-box" title="GitHub">${socialIcons.github}</a>`;
        html += `<a href="${linkedinUrl || '#'}" target="_blank" class="social-icon-box" title="LinkedIn">${socialIcons.linkedin}</a>`;
        html += `<a href="#" class="social-icon-box" title="Twitter">${socialIcons.twitter}</a>`;
        html += `<a href="${emailValue ? 'mailto:' + emailValue : '#'}" class="social-icon-box" title="Email">${socialIcons.email}</a>`;
        return html;
    };

    const headerSocial = document.querySelector(".portfolio-header .social-links");
    if (headerSocial) headerSocial.innerHTML = buildSocialHtml();

    const pSocial = document.getElementById("p-social-links");
    if (pSocial) pSocial.innerHTML = buildSocialHtml();

    // CO3: Arrow functions - String manipulation for initials
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const avatar = document.querySelector('.avatar-circle');
    if (avatar) avatar.innerText = initials || 'AJ';

    // CO3: Array methods - split, map, filter for skills processing
    const skills = document.getElementById("skills")?.value || "";
    const skillsArr = skills.split(',').map(s => s.trim()).filter(s => s !== "");
    let skillsHtml = "";
    if (skillsArr.length > 0) {
        skillsArr.forEach(s => {
            skillsHtml += `<span class="chip">${s}</span>`;
        });
    } else {
        const defaults = ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"];
        defaults.forEach(s => {
            skillsHtml += `<span class="chip">${s}</span>`;
        });
    }
    const pSkills = document.getElementById("p-skills");
    if (pSkills) pSkills.innerHTML = skillsHtml;

    // CO4: DOM Manipulation - Dynamic project cards generation
    let projectsHtml = "";
    if (projects.length > 0) {
        projects.forEach(proj => {
            const stackHtml = proj.stack.split(',').map(t => `<span>${t.trim()}</span>`).join('');
            projectsHtml += `
                <div class="project-item">
                    <div class="project-header">
                        <h4>${proj.title || "Project Title"}</h4>
                        <span class="external-link">↗️</span>
                    </div>
                    <p>${proj.desc || "Project description goes here..."}</p>
                    <div class="project-tags">
                        ${stackHtml}
                    </div>
                </div>`;
        });
    } else {
        projectsHtml = '<p style="color: #64748b; font-style: italic;">No projects added yet.</p>';
    }
    const pProjects = document.getElementById("p-projects");
    if (pProjects) pProjects.innerHTML = projectsHtml;

    // CO4: DOM Manipulation - Experience timeline generation
    let expHtml = "";
    if (experience.length > 0) {
        experience.forEach(exp => {
            expHtml += `
                <div style="margin-bottom: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                        <h4 style="margin: 0; font-size: 16px;">${exp.title || "Job Title"}</h4>
                        <span style="font-size: 13px; color: #0ea5e9;">${exp.duration || "Period"}</span>
                    </div>
                    <div style="font-size: 14px; color: #7dd3fc; margin-bottom: 8px;">${exp.company || "Company"}</div>
                    <p style="font-size: 14px; color: #94a3b8; line-height: 1.6; margin: 0;">${exp.desc || ""}</p>
                </div>`;
        });
    } else {
        expHtml = '<p style="color: #64748b; font-style: italic;">No experience added yet.</p>';
    }
    const pExp = document.getElementById("p-experience");
    if (pExp) pExp.innerHTML = expHtml;

    // CO4: DOM Manipulation - Education timeline generation
    let eduHtml = "";
    if (education.length > 0) {
        education.forEach(edu => {
            eduHtml += `
                <div style="margin-bottom: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 4px;">
                        <h4 style="margin: 0; font-size: 16px;">${edu.degree || "Degree"}</h4>
                        <span style="font-size: 13px; color: #0ea5e9;">${edu.year || "Year"}</span>
                    </div>
                    <div style="font-size: 14px; color: #94a3b8;">${edu.school || "University"}</div>
                </div>`;
        });
    } else {
        eduHtml = '<p style="color: #64748b; font-style: italic;">No education added yet.</p>';
    }
    const pEdu = document.getElementById("p-education");
    if (pEdu) pEdu.innerHTML = eduHtml;

    // CO4: DOM Manipulation - Syncing template name in editor header
    const templateName = document.getElementById("currentTemplateName");
    if (templateName) templateName.innerText = selectedTemplate || "Digital Sparkle";

    // CO4: DOM Manipulation - Template-specific class toggling
    const previewCanvas = document.getElementById("preview");
    if (previewCanvas) {
        if (selectedTemplate === "Digital Sparkle") {
            previewCanvas.classList.add("sparkle-template");
            previewCanvas.classList.remove("minimal-template");
            document.querySelectorAll(".project-item").forEach(item => item.classList.add("sparkle-project-card"));

            const expContainer = document.getElementById("p-experience");
            if (expContainer) expContainer.classList.add("sparkle-timeline");
            expContainer.querySelectorAll("div").forEach(div => div.classList.add("sparkle-timeline-item"));

            const eduContainer = document.getElementById("p-education");
            if (eduContainer) eduContainer.classList.add("sparkle-timeline");
            eduContainer.querySelectorAll("div").forEach(div => div.classList.add("sparkle-timeline-item"));

        } else {
            previewCanvas.classList.remove("sparkle-template");
            document.querySelectorAll(".project-item").forEach(item => item.classList.remove("sparkle-project-card"));
            document.getElementById("p-experience")?.classList.remove("sparkle-timeline");
            document.getElementById("p-education")?.classList.remove("sparkle-timeline");
        }
    }
}

// CO5: Advanced Web Development - Full HTML page generation
// CO3: Arrow functions & Template literals for HTML construction
function getFullHTML() {
    const nameVal = document.getElementById("name")?.value || "Alex Johnson";
    const titleVal = document.getElementById("title")?.value || "Full Stack Developer";
    const bioVal = document.getElementById("bio")?.value || "Passionate developer building scalable solutions.";
    const locVal = document.getElementById("location")?.value || "";
    const emailVal = document.getElementById("email-input")?.value || "";
    const phoneVal = document.getElementById("phone-input")?.value || "";
    const githubVal = document.getElementById("github-input")?.value || "#";
    const linkedinVal = document.getElementById("linkedin-input")?.value || "#";
    const skillsVal = document.getElementById("skills")?.value || "";
    const skillsArr = skillsVal ? skillsVal.split(',').map(s => s.trim()).filter(Boolean) : ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"];
    const initials = nameVal.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'AJ';

    const skillsHtml = skillsArr.map(s => `<span class="chip">${s}</span>`).join('');

    const projectsHtml = projects.length ? projects.map(p => {
        const stackTags = p.stack ? p.stack.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('') : '';
        return `<div class="proj-card">
            <div class="proj-head"><h4>${p.title || "Project"}</h4>${p.link && p.link !== '#' ? `<a href="${p.link}" target="_blank" class="proj-link">↗ View</a>` : ''}</div>
            <p>${p.desc || ""}</p>
            <div class="tags">${stackTags}</div>
        </div>`;
    }).join('') : '<p class="muted">No projects added.</p>';

    const expHtml = experience.length ? experience.map(e => `<div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-body">
            <div class="tl-row"><h4>${e.title || "Job Title"}</h4><span class="tl-date">${e.duration || ""}</span></div>
            <div class="tl-sub">${e.company || ""}</div>
            <p>${e.desc || ""}</p>
        </div>
    </div>`).join('') : '<p class="muted">No experience added.</p>';

    const eduHtml = education.length ? education.map(e => `<div class="tl-item">
        <div class="tl-dot"></div>
        <div class="tl-body">
            <div class="tl-row"><h4>${e.degree || "Degree"}</h4><span class="tl-date">${e.year || ""}</span></div>
            <div class="tl-sub">${e.school || ""}</div>
        </div>
    </div>`).join('') : '<p class="muted">No education added.</p>';

    const ghSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
    const liSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;
    const twSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>`;
    const emSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;

    const socialHtml = `
        <a href="${githubVal}" target="_blank" class="sib" title="GitHub">${ghSvg}</a>
        <a href="${linkedinVal}" target="_blank" class="sib" title="LinkedIn">${liSvg}</a>
        <a href="#" class="sib" title="Twitter">${twSvg}</a>
        <a href="${emailVal ? 'mailto:' + emailVal : '#'}" class="sib" title="Email">${emSvg}</a>`;

    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${nameVal} — Portfolio</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Inter',sans-serif;background:#020617;color:#f8fafc;min-height:100vh}
.wrap{background:radial-gradient(ellipse at 70% 0%,#1e293b 0%,#020617 55%);min-height:100vh;padding:80px 10%}
/* Hero */
.hero{text-align:center;padding-bottom:70px;border-bottom:1px solid rgba(255,255,255,.08);margin-bottom:60px}
.avatar{width:88px;height:88px;background:linear-gradient(135deg,#06b6d4,#2563eb);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:800;margin:0 auto 24px;box-shadow:0 0 30px rgba(6,182,212,.25)}
h1{font-size:clamp(36px,5vw,58px);font-weight:900;letter-spacing:-.03em;margin-bottom:8px}
.subtitle{font-size:20px;font-weight:600;color:#06b6d4;margin-bottom:16px}
.bio{font-size:16px;color:#94a3b8;max-width:600px;margin:0 auto 12px;line-height:1.7}
.meta{font-size:14px;color:#64748b;margin-bottom:28px}
/* Social icon boxes */
.social-row{display:flex;justify-content:center;gap:14px;margin-top:4px}
.sib{width:50px;height:50px;display:flex;align-items:center;justify-content:center;background:rgba(6,182,212,.04);border:1px solid rgba(6,182,212,.2);border-radius:13px;color:#06b6d4;text-decoration:none}
/* Sections */
.sec{margin-bottom:56px}
.sec-title{font-size:22px;font-weight:800;margin-bottom:24px;display:flex;align-items:center;gap:12px;color:#f8fafc}
.sec-title::before{content:'';display:block;width:4px;height:22px;background:#06b6d4;border-radius:2px;flex-shrink:0}
/* Chips */
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:7px 16px;background:rgba(6,182,212,.08);border:1px solid rgba(6,182,212,.2);border-radius:20px;font-size:13px;font-weight:500;color:#06b6d4}
/* Project cards */
.proj-card{background:rgba(15,23,42,.6);border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:24px;margin-bottom:18px}
.proj-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.proj-head h4{font-size:18px;font-weight:700}
.proj-link{color:#06b6d4;text-decoration:none;font-size:13px;border:1px solid rgba(6,182,212,.3);padding:4px 12px;border-radius:6px}
.proj-card p{color:#94a3b8;font-size:14px;line-height:1.6;margin-bottom:14px}
.tags{display:flex;flex-wrap:wrap;gap:8px}
.tag{padding:3px 12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);border-radius:6px;font-size:12px;color:#64748b}
/* Timeline */
.timeline{padding-left:28px;border-left:2px solid rgba(255,255,255,.08)}
.tl-item{position:relative;margin-bottom:34px}
.tl-dot{position:absolute;left:-37px;top:5px;width:14px;height:14px;background:#06b6d4;border:3px solid #020617;border-radius:50%;box-shadow:0 0 8px rgba(6,182,212,.5)}
.tl-row{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}
.tl-row h4{font-size:16px;font-weight:700}
.tl-date{font-size:13px;color:#06b6d4}
.tl-sub{font-size:13px;color:#94a3b8;margin-bottom:8px}
.tl-item p{font-size:14px;color:#64748b;line-height:1.6}
.muted{color:#64748b;font-style:italic;font-size:14px}
/* Footer */
footer{text-align:center;border-top:1px solid rgba(255,255,255,.08);padding-top:50px;margin-top:50px}
footer .social-row{margin-bottom:16px}
footer p{color:#64748b;font-size:13px;margin-bottom:4px}
.branding{color:rgba(255,255,255,.15);font-size:12px;margin-top:12px}
</style>
</head>
<body>
<div class="wrap">
  <div class="hero">
    <div class="avatar">${initials}</div>
    <h1>${nameVal}</h1>
    <p class="subtitle">${titleVal}</p>
    ${locVal ? `<p class="meta">📍 ${locVal}</p>` : ''}
    <p class="bio">${bioVal}</p>
    <div class="social-row">${socialHtml}</div>
  </div>

  <div class="sec">
    <h2 class="sec-title">Skills</h2>
    <div class="chips">${skillsHtml}</div>
  </div>

  <div class="sec">
    <h2 class="sec-title">Projects</h2>
    ${projectsHtml}
  </div>

  <div class="sec">
    <h2 class="sec-title">Experience</h2>
    <div class="timeline">${expHtml}</div>
  </div>

  <div class="sec">
    <h2 class="sec-title">Education</h2>
    <div class="timeline">${eduHtml}</div>
  </div>

  <footer>
    <div class="social-row">${socialHtml}</div>
    ${emailVal ? `<p>${emailVal}</p>` : ''}
    ${phoneVal ? `<p>${phoneVal}</p>` : ''}
    <p class="branding">Built with ProfileCraft ⚡</p>
  </footer>
</div>
</body>
</html>`;
}


// CO4: DOM & Events - Open preview in new window
function previewPortfolio() {
    const win = window.open("", "_blank");
    win.document.write(getFullHTML());
    win.document.close();
}

// CO4: Browser storage - localStorage for saving portfolio data
// CO3: Objects - JSON serialization of portfolio state
function savePortfolio() {
    const data = {
        name: document.getElementById("name").value,
        title: document.getElementById("title").value,
        bio: document.getElementById("bio").value,
        location: document.getElementById("location").value,
        email: document.getElementById("email-input").value,
        phone: document.getElementById("phone-input").value,
        github: document.getElementById("github-input").value,
        linkedin: document.getElementById("linkedin-input").value,
        skills: document.getElementById("skills").value,
        projects: projects,
        experience: experience,
        education: education,
        selectedTemplate: selectedTemplate
    };
    localStorage.setItem("portfolioData", JSON.stringify(data));
    alert("✨ Portfolio saved successfully!");
}

// CO4: Browser storage - Loading saved data from localStorage
// CO3: Conditions - if checks for null safety
function loadPortfolio() {
    const saved = localStorage.getItem("portfolioData");
    if (saved) {
        const data = JSON.parse(saved);
        if (document.getElementById("name")) document.getElementById("name").value = data.name || "";
        if (document.getElementById("title")) document.getElementById("title").value = data.title || "";
        if (document.getElementById("bio")) document.getElementById("bio").value = data.bio || "";
        if (document.getElementById("location")) document.getElementById("location").value = data.location || "";
        if (document.getElementById("email-input")) document.getElementById("email-input").value = data.email || "";
        if (document.getElementById("phone-input")) document.getElementById("phone-input").value = data.phone || "";
        if (document.getElementById("github-input")) document.getElementById("github-input").value = data.github || "";
        if (document.getElementById("linkedin-input")) document.getElementById("linkedin-input").value = data.linkedin || "";
        if (document.getElementById("skills")) document.getElementById("skills").value = data.skills || "";

        projects = data.projects || projects;
        experience = data.experience || experience;
        education = data.education || education;
        selectedTemplate = data.selectedTemplate || selectedTemplate;

        renderProjectInputs();
        renderExperienceInputs();
        renderEducationInputs();
        updatePreview();
    }
}

// CO5: Advanced Web Development - File download using Blob API
function downloadPortfolio() {
    const content = getFullHTML();
    const blob = new Blob([content], { type: "text/html" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio.html";
    a.click();
}

// CO4: DOM & Events - DOMContentLoaded event listener
// CO4: Event handling - addEventListener for button clicks
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolio();
    updatePreview();
    renderProjectInputs();
    renderExperienceInputs();
    renderEducationInputs();

    document.getElementById("isPreviewBtn")?.addEventListener("click", previewPortfolio);
    document.getElementById("isSaveBtn")?.addEventListener("click", savePortfolio);
    document.getElementById("isDownloadBtn")?.addEventListener("click", downloadPortfolio);
});
