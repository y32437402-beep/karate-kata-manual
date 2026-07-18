
// ۱. مدیریت باز و بسته شدن سایدبار
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('closed');
}

// ۲. مدیریت باز و بسته شدن آکاردئون‌ها (وقتی روی خود تایتل کلیک میشه)
function toggleAccordion(headerElement) {
    const item = headerElement.parentElement;
    // اگر می‌خوای با باز شدن یکی، بقیه بسته بشن، خط زیر رو فعال کن:
    // closeAllAccordions(); 
    item.classList.toggle('active');
}

// تابع کمکی برای بستن همه آکاردئون‌ها (اختیاری)
function closeAllAccordions() {
    const items = document.querySelectorAll('.accordion-item');
    items.forEach(item => item.classList.remove('active'));
}

// ۳. جادوی اصلی: وقتی از سایدبار کلیک می‌شه، هم اسکرول کن هم بازش کن
function navigateToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        // اول: باز کردن آکاردئون
        element.classList.add('active');

        // دوم: اسکرول کردن به سمت آن
        setTimeout(() => {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 100); // یک تاخیر خیلی کم برای اینکه مرورگر فرصت باز شدن رو داشته باشه
    }
    console.log(element)
    
}
