let currentTheme = "style.css";

function toggleTheme() {
    const themeLink = document.getElementById('theme-style');
    
    if (currentTheme === "style.css") {
        currentTheme = "style2.css";
        themeLink.href = currentTheme;
        localStorage.setItem('theme', 'dark');
    } else {
        currentTheme = "style.css";
        themeLink.href = currentTheme;
        localStorage.setItem('theme', 'light');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    const themeLink = document.getElementById('theme-style');
    
    if (savedTheme === 'dark') {
        currentTheme = "style2.css";
        themeLink.href = currentTheme;
    }
});