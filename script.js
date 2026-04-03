
/*for theme toggle*/
function calculateSettingAsThemeString({ localStorageTheme, systemSettingDark }) {
    if (localStorageTheme !== null) {
      return localStorageTheme;
    }
  
    if (systemSettingDark.matches) {
      return "dark";
    }
  
    return "light";
  }
  
  function updateButton({ buttonEl, isDark }) {
    const newCta = isDark ? "Change to light theme" : "Change to dark theme";
    buttonEl.setAttribute("aria-label", newCta);
    
  }
  

  function updateThemeOnHtmlEl({ theme }) {
    document.querySelector("html").setAttribute("data-theme", theme);
  }
  
  
  const button = document.querySelector("[data-theme-toggle]");
  const localStorageTheme = localStorage.getItem("theme");
  const systemSettingDark = window.matchMedia("(prefers-color-scheme: dark)");
  
  let currentThemeSetting = calculateSettingAsThemeString({ localStorageTheme, systemSettingDark });
  
  updateButton({ buttonEl: button, isDark: currentThemeSetting === "dark" });
  updateThemeOnHtmlEl({ theme: currentThemeSetting });
  

  button.addEventListener("click", (event) => {
    const newTheme = currentThemeSetting === "dark" ? "light" : "dark";
  
    localStorage.setItem("theme", newTheme);
    updateButton({ buttonEl: button, isDark: newTheme === "dark" });
    updateThemeOnHtmlEl({ theme: newTheme });
  
    currentThemeSetting = newTheme;
  }); 

  const projectsTrack = document.querySelector("[data-projects-track]");
  const projectsPrev = document.querySelector("[data-projects-prev]");
  const projectsNext = document.querySelector("[data-projects-next]");

  function updateProjectsButtons() {
    if (!projectsTrack || !projectsPrev || !projectsNext) {
      return;
    }

    const maxScrollLeft = projectsTrack.scrollWidth - projectsTrack.clientWidth;
    projectsPrev.disabled = projectsTrack.scrollLeft <= 0;
    projectsNext.disabled = projectsTrack.scrollLeft >= maxScrollLeft - 1;
  }

  function moveProjects(direction) {
    if (!projectsTrack) {
      return;
    }

    projectsTrack.scrollBy({
      left: direction * projectsTrack.clientWidth,
      behavior: "smooth",
    });
  }

  if (projectsTrack && projectsPrev && projectsNext) {
    projectsPrev.addEventListener("click", () => moveProjects(-1));
    projectsNext.addEventListener("click", () => moveProjects(1));
    projectsTrack.addEventListener("scroll", updateProjectsButtons, { passive: true });
    window.addEventListener("resize", updateProjectsButtons);
    updateProjectsButtons();
  }

  /*make changes with contenteditable*/

  window.onload = function() {
	if(localStorage.getItem('.About .card blockquote')) {
		document.querySelector('.About .card blockquote').innerHTML = localStorage.getItem('.About .card blockquote');
  }
	lucide.createIcons();
}

let editBtn = document.querySelector('#edit_blockquote');
let content = document.querySelector('.About .card blockquote');

if (editBtn && content) {
  editBtn.addEventListener('click', () => {
  content.contentEditable = !content.isContentEditable;
  if(content.contentEditable === 'false') {
   localStorage.setItem('.About .card blockquote', content.innerHTML);
  }
  });
}

