const googleAppsSvg = document.getElementById("googleAppsSvg")
const googleApps = document.getElementById("googleApps")
const searchInput = document.getElementById('searchInput');
const suggestionsBox = document.getElementById('suggestionsBox');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');
const wrapper = document.querySelector('.searchWrapper');
let history = JSON.parse(localStorage.getItem('googleSearchHistory')) || [];

// account section
const trigger = document.getElementById('accountTrigger');
const popover = document.getElementById('accountPopover');
const closeBtn = document.getElementById('closePopover');

// settings section for theme
const settingsBtn = document.getElementById('settingsBtn');
const settingsPopover = document.getElementById('settingsPopover');
const themeToggle = document.getElementById('themeToggle');
const themeStatus = document.getElementById('themeStatus');
const themeIcon = document.getElementById('themeIcon');


googleAppsSvg.addEventListener("click", () => {
    if (googleApps.style.display === "none") {
        googleApps.style.display = "block";
    } else {
        googleApps.style.display = "none";
    }
})

const displayHistory = () => {

    if (history.length === 0) {
        suggestionsBox.classList.add('hidden'); // toggling classlist for displaying  the history
        wrapper.classList.remove('active'); // removing the border radius on bottom for serachwrapper
        return;
    }

    historyList.innerHTML = history.map(term => `
        <div class="historyItem" onclick="performSearch('${term}')">
            <i class="fa-solid fa-clock-rotate-left"></i>
            <span>${term}</span>
        </div>
    `).join('');

    suggestionsBox.classList.remove('hidden');
    wrapper.classList.add('active');
}

searchInput.addEventListener('focus', displayHistory);


const performSearch = (query) => {
    const searchTerm = query || searchInput.value.trim();

    if (searchTerm) {
        history = [searchTerm, ...history.filter(item => item !== searchTerm)].slice(0, 8);

        localStorage.setItem('googleSearchHistory', JSON.stringify(history));

        alert(`Searching for: ${searchTerm}`);
        searchInput.value = ""; 
        // suggestionsBox.classList.add('hidden');
        displayHistory();
    }
}


// searching the query
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        performSearch();
    }
});

// clearing the history
const clearHistory= ()=>{
    localStorage.removeItem('googleSearchHistory');
    history =[];
    displayHistory();
}
clearHistoryBtn.addEventListener('click', clearHistory);

// Hiding dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.inputContainer') && !e.target.closest('#suggestionsBox')) {
        suggestionsBox.classList.add('hidden');
        document.querySelector('.searchWrapper').classList.remove('active');
    }
});

// Toggle menu
trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    popover.classList.toggle('accountSectionhidden');
});

closeBtn.addEventListener('click', () => {
    popover.classList.add('accountSectionhidden');
});

// Close when clicking outside
document.addEventListener('click', (e) => {
    if (!popover.contains(e.target) && e.target !== trigger) {
        popover.classList.add('accountSectionhidden');
    }
});




// 1. Toggle Settings Popover
settingsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    settingsPopover.classList.toggle('settingsDisplay');
});

// 2. Dark Theme Logic
themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('darkMode');
    
    // Update Text and Icon
    if (isDark) {
        themeStatus.textContent = "On";
        themeIcon.className = "fa-solid fa-moon";
        localStorage.setItem('theme', 'dark');
    } else {
        themeStatus.textContent = "Off";
        themeIcon.className = "fa-solid fa-sun";
        localStorage.setItem('theme', 'light');
    }
});

// 3. Close popover when clicking outside
document.addEventListener('click', (e) => {
    if (!settingsPopover.contains(e.target) && e.target !== settingsBtn) {
        settingsPopover.classList.remove('settingsDisplay');
    }
});

// 4. Load saved theme preference on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('darkMode');
        themeStatus.textContent = "On";
        themeIcon.className = "fa-solid fa-moon";
    }
});