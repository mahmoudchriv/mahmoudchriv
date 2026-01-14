// assets/script.js

// ⚠️ ❗❗ ضع هنا رابط Google Apps Script بعد النشر ❗❗
const API_URL = "https://script.google.com/macros/s/AKfycbyCdjieOxkek3nSsW5rTJmSYPu1r-YHiJpYaWayyF_m83X-CLo4WM1rekeiqlhV71mv/exec";

let currentUser = null;

// --- وظائف عامة ---
function logout() {
    localStorage.removeItem('familyFundUser');
    currentUser = null;
    window.location.href = 'index.html';
}

// --- تحقق من الجلسة عند التحميل ---
document.addEventListener('DOMContentLoaded', function() {
    const saved = JSON.parse(localStorage.getItem('familyFundUser'));
    if (saved) {
        currentUser = saved;
        // إذا فتح المستخدم admin.html بدون صلاحية
        if (window.location.pathname.includes('admin.html') && saved.role !== 'admin') {
            alert("ليس لديك صلاحية الوصول إلى هذه الصفحة.");
            window.location.href = 'index.html';
        }
    }
});