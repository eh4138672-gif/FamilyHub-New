const getCurrentUser = () => {
    const storedUsers = localStorage.getItem('users');
    const usersArray = storedUsers ? JSON.parse(storedUsers) : [];
    const activeUser = localStorage.getItem('activeUser');
    return activeUser ? JSON.parse(activeUser) : null;
}

const btnSubmit = document.getElementById('btn-submit');

btnSubmit.addEventListener('click', (e) => {
    e.preventDefault();

    const user = getCurrentUser();

    if (!user) {
        alert("אינך מחובר למערכת! מעביר לעמוד התחברות.");
        window.location.href = 'login.html';
        return;
    }

    const events = JSON.parse(localStorage.getItem('events')) || [];

    const formData = {
        id: events.length > 0 ? Math.max(...events.map(item => item.id)) + 1 : 1,
        name: document.getElementById('eventName').value,
        description: document.getElementById('eventDescription').value,
        date: document.getElementById('eventDate').value,
        familyCode: user.codeFamily
    };

    if (!formData.name || !formData.date) {
        alert("אנא מלא את שם האירוע והתאריך!");
        return;
    }

    events.push(formData);
    localStorage.setItem('events', JSON.stringify(events));

    alert("האירוע נוסף בהצלחה!");
    window.location.href = 'calendar.html';
});