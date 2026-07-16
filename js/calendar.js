const currentUser = () => {
    try {
        return JSON.parse(localStorage.getItem('activeUser')) || null;
    } catch (e) {
        console.error("שגיאה בקריאת המשתמש המחובר:", e);
        return null;
    }
};

const checkUserType = () => {
    const addEventBtn = document.getElementById('addEventBtn') || document.getElementById('add-event-btn') || document.querySelector('.btn-primary'); 

    if (!addEventBtn) {
        console.warn("כפתור הוספת אירוע לא נמצא בעמוד הנוכחי");
        return; 
    }

    const user = currentUser(); 

    if (user && user.typeofUser === "admin") {
        addEventBtn.style.display = 'block';
    } else {
        addEventBtn.style.display = 'none';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    checkUserType();

    const addEventBtn = document.getElementById('addEventBtn') || document.getElementById('add-event-btn') || document.querySelector('.btn-primary'); 
    if (addEventBtn) {
        addEventBtn.addEventListener('click', () => {
            window.location.href = 'add_event.html';
        });
    }
});

const months = [
    "ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", 
    "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"
];

let currentDate = new Date();
let currentMonth = currentDate.getMonth(); 
let currentYear = currentDate.getFullYear();

const calendarTitle = document.getElementById("calendarTitle");
const calendarDaysContainer = document.getElementById("calendarDays");
const prevMonthBtn = document.getElementById("prevMonthBtn");
const nextMonthBtn = document.getElementById("nextMonthBtn");

function renderCalendar() {
    if (!calendarTitle || !calendarDaysContainer) return;

    calendarTitle.textContent = `${months[currentMonth]} ${currentYear}`;

    calendarDaysContainer.innerHTML = "";

    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

    for (let i = 0; i < firstDayIndex; i++) {
        const emptyDiv = document.createElement("div");
        calendarDaysContainer.appendChild(emptyDiv);
    }

    const user = currentUser();
    const allEvents = JSON.parse(localStorage.getItem('events')) || [];

    const familyEvents = user 
        ? allEvents.filter(event => event.familyCode === user.codeFamily)
        : [];

    const daysArray = Array.from({ length: totalDays }, (_, index) => index + 1);

    daysArray.forEach(day => {
        const dayDiv = document.createElement("div");
        dayDiv.style.padding = "10px";
        dayDiv.style.cursor = "pointer";
        dayDiv.style.position = "relative"; 
        dayDiv.className = "calendar-day-item";

        const dayNumber = document.createElement("span");
        dayNumber.textContent = day;
        dayDiv.appendChild(dayNumber);

        const today = new Date();
        if (day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()) {
            dayNumber.style.backgroundColor = "#008B95";
            dayNumber.style.color = "white";
            dayNumber.style.borderRadius = "50%";
            dayNumber.style.display = "inline-block";
            dayNumber.style.width = "25px";
            dayNumber.style.height = "25px";
            dayNumber.style.lineHeight = "25px";
        }

        const formattedMonth = String(currentMonth + 1).padStart(2, '0');
        const formattedDay = String(day).padStart(2, '0');
        const dateString = `${currentYear}-${formattedMonth}-${formattedDay}`;

        const dayEvents = familyEvents.filter(event => event.date === dateString);

        if (dayEvents.length > 0) {
            const eventDot = document.createElement("div");
            eventDot.style.width = "6px";
            eventDot.style.height = "6px";
            eventDot.style.backgroundColor = "#F45B69"; 
            eventDot.style.borderRadius = "50%";
            eventDot.style.margin = "3px auto 0 auto";
            dayDiv.appendChild(eventDot);

            const eventNames = dayEvents.map(e => e.name).join(", ");
            dayDiv.title = `אירועים: ${eventNames}`;
        }

        calendarDaysContainer.appendChild(dayDiv);
    });
}

if (prevMonthBtn) {
    prevMonthBtn.addEventListener("click", () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });
}

if (nextMonthBtn) {
    nextMonthBtn.addEventListener("click", () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });
}

// הרצה ראשונית של לוח השנה
renderCalendar();