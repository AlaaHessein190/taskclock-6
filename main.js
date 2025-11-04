// دالة لإضافة صفر أمام الأرقام الأقل من 10
function formatTimeUnit(unit) {
    return unit < 10 ? '0' + unit : unit;
}

// دالة تحديث الساعة والتاريخ
function updateClock() {
    const now = new Date(); // جلب الوقت والتاريخ الحالي

    //  الساعات، الدقائق، الثواني
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // إضافة صفر إذا كان الرقم أقل من 10
    hours = formatTimeUnit(hours);
    minutes = formatTimeUnit(minutes);
    seconds = formatTimeUnit(seconds);

    // 
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;

    //  عرض التاريخ واليوم 
    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const dayName = daysOfWeek[now.getDay()]; 
    const dayOfMonth = now.getDate();
    const month = now.getMonth() + 1; // ترجع 0-11
    const year = now.getFullYear();

   
    document.getElementById('date').textContent = `${dayName}, ${formatTimeUnit(dayOfMonth)}.${formatTimeUnit(month)}.${year}`;
}


updateClock();

// تحديث الساعة كل ثانية
setInterval(updateClock, 1000);


document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const circle1 = document.createElement('div');
    circle1.classList.add('circle');
    const circle2 = document.createElement('div');
    circle2.classList.add('circle');

    body.appendChild(circle1);
    body.appendChild(circle2);
});