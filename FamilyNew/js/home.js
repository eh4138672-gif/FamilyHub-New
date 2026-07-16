const events1 = getEvents();

const updateHomePage = () => {
    let ul = document.querySelector('.event-list');

    if (!ul) return;

    ul.innerHTML = '';

    if (events1.length === 0) {
        const noEventsMessage = document.createElement('p');
        noEventsMessage.textContent = 'אין אירועים קרובים';
        ul.appendChild(noEventsMessage);
    }
    else {
        const todayStr = new Date().toDateString();
        const displayEvents = events1.filter(event => {
            return new Date(event.date).toDateString() === todayStr;
        });

        displayEvents.forEach(element => {
            const li = document.createElement('li');
            li.className = 'event-item';

            const badge = document.createElement('span');
            
            const isToday = new Date(element.date).toDateString() === todayStr;
            if (isToday) {
                badge.className = 'event-badge'; 
                badge.textContent = 'היום';
            } else {
                badge.className = 'event-date'; 
                const eventDate = new Date(element.date);
                const options = { day: 'numeric', month: 'short' };
                badge.textContent = eventDate.toLocaleDateString('he-IL', options);
            }

            const detailsDiv = document.createElement('div');
            detailsDiv.className = 'event-details';

            const title = document.createElement('h4');
            title.textContent = element.name; 

            const description = document.createElement('p');
            description.textContent = element.description; 

            detailsDiv.appendChild(title);
            detailsDiv.appendChild(description);

            li.appendChild(detailsDiv); 
            li.appendChild(badge);     

            ul.appendChild(li);
        });

        console.log(displayEvents);
    }
}

const updateTodayAlerts = () => {
    // מציאת המיכל של העדכונים (ודאי שב-HTML יש אלמנט עם קלאס updates-container בתוך התיבה השמאלית)
    const updatesContainer = document.querySelector('.updates-container');
    if (!updatesContainer) return;

    updatesContainer.innerHTML = ''; 

    // יצירת מחרוזת תאריך של היום בפורמט תואם (לדוגמה: 16.7.2026)
    const today = new Date();
    const todayStr = `${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`;
    
    let dailyUpdates = [];

    // שליפת שיתופים מהיום
    if (typeof getShares === 'function') {
        const shares = getShares();
        shares.forEach(share => {
            // השוואת תאריך השיתוף לתאריך של היום
            if (share.date === todayStr) {
                dailyUpdates.push({
                    type: 'share',
                    tagClass: 'badge-update', // משתמש במחלקה הוורודה החדשה שלך!
                    tagText: 'שיתוף חדש',
                    text: `${share.author || 'בן משפחה'} העלה שיתוף: "${share.title}"`
                });
            }
        });
    }

    // שליפת עדכונים כספיים מהיום (אם קיימים)
    if (typeof getPayments === 'function') {
        const payments = getPayments();
        const paymentsToday = payments.filter(p => p.date === todayStr); // או התאמה לפורמט התאריך של התשלומים
        
        paymentsToday.forEach(payment => {
            dailyUpdates.push({
                type: 'finance',
                tagClass: 'tag-finance',
                tagText: 'תשלום חדש',
                text: `${payment.paidBy || 'בן משפחה'} עדכן תשלום של ₪${payment.amount} עבור ${payment.paymentFor}`
            });
        });
    }

    // הצגת העדכונים או הודעת ברירת מחדל
    if (dailyUpdates.length === 0) {
        const noUpdates = document.createElement('p');
        noUpdates.textContent = 'אין עדכונים חדשים מהיום';
        noUpdates.style.textAlign = 'center';
        noUpdates.style.color = '#999';
        noUpdates.style.fontSize = '14px';
        noUpdates.style.marginTop = '20px';
        updatesContainer.appendChild(noUpdates);
    } else {
        dailyUpdates.forEach(update => {
            const updateBox = document.createElement('div');
            updateBox.className = 'update-box';
            updateBox.style.display = 'flex';
            updateBox.style.alignItems = 'center';
            updateBox.style.gap = '10px';
            updateBox.style.padding = '10px';
            updateBox.style.borderBottom = '1px solid #eee';

            const tag = document.createElement('span');
            tag.className = `update-tag ${update.tagClass}`;
            tag.textContent = update.tagText;
            tag.style.padding = '4px 8px';
            tag.style.borderRadius = '4px';
            tag.style.fontSize = '12px';
            tag.style.fontWeight = 'bold';

            const textContent = document.createElement('p');
            textContent.textContent = update.text;
            textContent.style.margin = '0';
            textContent.style.fontSize = '14px';

            updateBox.appendChild(tag);
            updateBox.appendChild(textContent);
            updatesContainer.appendChild(updateBox);
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    updateHomePage();
    updateTodayAlerts();
});

let inactivityTimer;
const logoutUser = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "../index.html";
};
const resetInactivityTimer = () => {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        if (confirm("נראה שלא היית פעילה לאחרונה. האם את עדיין כאן?")) {
            resetInactivityTimer();
        } else {
            logoutUser();
        }
    }, 500000);
};

const startLiveClock = () => {
    setInterval(() => {
        const clockEl = document.getElementById("live-clock");
        if (clockEl) {
            clockEl.textContent = new Date().toLocaleTimeString("he-IL");
        }
    }, 1000);
};

resetInactivityTimer();
startLiveClock();