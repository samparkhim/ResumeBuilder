/* ----- Frontend-only Resume Builder with advanced features ----- */

/* Profile Photo Upload & Preview */
document.getElementById('photoInput').addEventListener('change', function(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const photoPreview = document.getElementById('photoPreview');
      photoPreview.innerHTML = `<img src="${e.target.result}" alt="Profile Photo" style="max-width:150px; max-height:150px; border-radius:50%;" />`;
      // Save photo data URL in localStorage for load
      localStorage.setItem('profilePhoto', e.target.result);
      generateResume();
    };
    reader.readAsDataURL(file);
  }
});

// Load profile photo from localStorage on page load
window.addEventListener('DOMContentLoaded', function() {
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    document.getElementById('photoPreview').innerHTML =
      `<img src="${savedPhoto}" alt="Profile Photo" style="max-width:150px; max-height:150px; border-radius:50%;" />`;
  }
});

// Summary Word Count & Live Resume Preview for Summary & other inputs
const summaryElem = document.getElementById('summary');
const summaryCountElem = document.getElementById('summaryCount');
if (summaryElem && summaryCountElem) {
  summaryElem.addEventListener('input', () => {
    const words = summaryElem.value.trim().split(/\s+/).filter(Boolean);
    summaryCountElem.textContent = `(${words.length} words)`;
    generateResume();
  });
}

['name', 'email', 'phone', 'education', 'experience', 'skills', 'projects', 'certifications', 'languages', 'hobbies', 'theme'].forEach(id => {
  const elem = document.getElementById(id);
  if (elem) {
    elem.addEventListener('input', generateResume);
  }
});

// Autosave every 10 seconds
setInterval(() => {
  const data = collectFormData();
  localStorage.setItem("resumeProData", JSON.stringify(data));
}, 10000);

// Collect all data from form
function collectFormData() {
  return {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    summary: document.getElementById("summary").value.trim(),
    education: document.getElementById("education").value.trim(),
    experience: document.getElementById("experience").value.trim(),
    skills: document.getElementById("skills").value.trim(),
    projects: document.getElementById("projects").value.trim(),
    certifications: document.getElementById("certifications").value.trim(),
    languages: document.getElementById("languages").value.trim(),
    hobbies: document.getElementById("hobbies").value.trim(),
    theme: document.getElementById("theme").value || "classic"
  };
}

// Build resume preview HTML including photo if any
function buildResumeHTML(data) {
  const photo = localStorage.getItem('profilePhoto');
  const photoHTML = photo ? `<img src="${photo}" alt="Profile Photo" style="max-width:120px; max-height:120px; border-radius:50%; float:right; margin-left:20px;"/>` : '';
  return `
    ${photoHTML}
    <h2>${data.name}</h2>
    <p><i class="fas fa-envelope"></i> ${data.email}</p>
    <p><i class="fas fa-phone"></i> ${data.phone}</p>
  
    <h3><i class="fas fa-user"></i> Summary</h3>
    <p>${data.summary}</p>
  
    <h3><i class="fas fa-graduation-cap"></i> Education</h3>
    <p>${data.education}</p>
  
    <h3><i class="fas fa-briefcase"></i> Experience</h3>
    <p>${data.experience}</p>
  
    <h3><i class="fas fa-tools"></i> Skills</h3>
    <ul>${data.skills.split(",").map(s => `<li>${s.trim()}</li>`).join("")}</ul>
  
    ${data.projects ? `<h3><i class="fas fa-code"></i> Projects</h3><p>${data.projects}</p>` : ""}
    ${data.certifications ? `<h3><i class="fas fa-certificate"></i> Certifications</h3><p>${data.certifications}</p>` : ""}
    ${data.languages ? `<h3><i class="fas fa-language"></i> Languages</h3><ul>${data.languages.split(",").map(l => `<li>${l.trim()}</li>`).join("")}</ul>` : ""}
    ${data.hobbies ? `<h3><i class="fas fa-heart"></i> Hobbies & Interests</h3><ul>${data.hobbies.split(",").map(h => `<li>${h.trim()}</li>`).join("")}</ul>` : ''}
  `;
}

// Generate resume preview and apply theme
function generateResume() {
  const data = collectFormData();
  const resumeHTML = buildResumeHTML(data);
  const resumeElem = document.getElementById("resume");
  resumeElem.innerHTML = resumeHTML;
  changeTheme(data.theme);
}

// Change resume theme preview
function changeTheme(theme) {
  if (!theme) theme = document.getElementById("theme").value;
  const resume = document.getElementById("resume");
  resume.className = `resume ${theme}`;
}

// Download resume as PDF
function downloadPDF() {
  generateResume();
  const element = document.getElementById("resume");
  element.classList.add("pdf-mode");

  const opt = {
    margin: 10,
    filename: "resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollY: -window.scrollY },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
  };

  setTimeout(() => {
    html2pdf().set(opt).from(element).save().finally(() => {
      element.classList.remove("pdf-mode");
    });
  }, 300);
}

// Save resume to localStorage
function saveResume() {
  const data = collectFormData();
  localStorage.setItem("resumeProData", JSON.stringify(data));
  alert("Resume saved locally!");
}

// Load saved resume from localStorage
function loadResume() {
  const data = JSON.parse(localStorage.getItem("resumeProData") || 'null');
  if (!data) return alert("No saved resume found.");
  populateFormFromData(data);
  generateResume();
}

// Populate form fields from data object
function populateFormFromData(data) {
  document.getElementById("name").value = data.name || "";
  document.getElementById("email").value = data.email || "";
  document.getElementById("phone").value = data.phone || "";
  document.getElementById("summary").value = data.summary || "";
  document.getElementById("education").value = data.education || "";
  document.getElementById("experience").value = data.experience || "";
  document.getElementById("skills").value = data.skills || "";
  document.getElementById("theme").value = data.theme || "classic";
  document.getElementById("projects").value = data.projects || "";
  document.getElementById("certifications").value = data.certifications || "";
  document.getElementById("languages").value = data.languages || "";
  document.getElementById("hobbies").value = data.hobbies || "";
  changeTheme();
}

// Clear saved resume
function clearSavedResume() {
  localStorage.removeItem("resumeProData");
  alert("Local saved resume cleared.");
}

// Scroll smoothly to the builder section
function scrollToBuilder() {
  document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
}

// Dark mode toggle
function toggleDarkMode() {
  const body = document.body;
  const isDark = body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
  const toggleBtn = document.querySelector(".toggle-dark");
  if (toggleBtn) toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// Import/Export JSON features
function exportJSON() {
  const data = collectFormData();
  const dataStr = JSON.stringify(data, null, 2);
  const blob = new Blob([dataStr], {type: 'application/json'});
  const url = URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importJSON() {
  document.getElementById('importFile').click();
}

function handleImportFile(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const data = JSON.parse(e.target.result);
        populateFormFromData(data);
        generateResume();
      } catch (err) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  }
}

// Print preview modal functions
function openPrintPreview() {
  const content = document.getElementById('resume').innerHTML;
  const previewContent = document.getElementById('printPreviewContent');
  previewContent.innerHTML = content;
  document.getElementById('printPreviewModal').style.display = 'block';
}

function closePrintPreview() {
  document.getElementById('printPreviewModal').style.display = 'none';
}

function printResume() {
  closePrintPreview();
  window.print();
}

window.addEventListener("DOMContentLoaded", () => {
  // Load saved resume if any and photo
  loadResume();
  const savedPhoto = localStorage.getItem('profilePhoto');
  if (savedPhoto) {
    document.getElementById('photoPreview').innerHTML =
      `<img src="${savedPhoto}" alt="Profile Photo" style="max-width:150px; max-height:150px; border-radius:50%;" />`;
  }
  const savedMode = localStorage.getItem("darkMode");
  if (savedMode === "enabled") {
    document.body.classList.add("dark-mode");
    const btn = document.querySelector(".toggle-dark");
    if (btn) btn.textContent = "☀️ Light Mode";
  }
});

// Expose functions globally for HTML events
window.generateResume = generateResume;
window.saveResume = saveResume;
window.loadResume = loadResume;
window.clearSavedResume = clearSavedResume;
window.scrollToBuilder = scrollToBuilder;
window.toggleDarkMode = toggleDarkMode;
window.downloadPDF = downloadPDF;
window.exportJSON = exportJSON;
window.importJSON = importJSON;
window.handleImportFile = handleImportFile;
window.openPrintPreview = openPrintPreview;
window.closePrintPreview = closePrintPreview;
window.printResume = printResume;
