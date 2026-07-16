const nowPayments = JSON.parse(localStorage.getItem("payments")) || [];
const addPayment = (item) => {
    const currentPayments = JSON.parse(localStorage.getItem("payments")) || [];
    currentPayments.push(item);
    localStorage.setItem('payments', JSON.stringify(currentPayments));
}

const setDataToLocalStorage = () => {
    if (!localStorage.getItem('events')) 
        localStorage.setItem('events', JSON.stringify(events));
    if (!localStorage.getItem('payments'))
        localStorage.setItem('payments', JSON.stringify(payments));
    if (!localStorage.getItem('users'))
        localStorage.setItem('users', JSON.stringify(users));
    if (!localStorage.getItem('shares'))
        localStorage.setItem('shares', JSON.stringify(shares));
}
setDataToLocalStorage();

const getPayments = () => {
    return JSON.parse(localStorage.getItem("payments")) || [];
}

const getEvents = () => {
    return JSON.parse(localStorage.getItem("events")) || [];
}

const getUsers = () => {
    return JSON.parse(localStorage.getItem("users")) || [];
}

const setPayments = (payment) => {
    const currentPayments = getPayments();
    currentPayments.push(payment);
    localStorage.setItem("payments", JSON.stringify(currentPayments));
}

const setEvents = (event) => {
    const currentEvents = getEvents();
    currentEvents.push(event);
    localStorage.setItem("events", JSON.stringify(currentEvents));
}

const setUsers = (user) => {
    const currentUsers = getUsers();
    currentUsers.push(user);
    localStorage.setItem("users", JSON.stringify(currentUsers));
}

const getShares = () => {
    return JSON.parse(localStorage.getItem("shares") || []);
}

const setShares = (share) => {
    const currentShares = getShares();
    currentShares.push(share);
    localStorage.setItem("shares", JSON.stringify(currentShares));
}
// localStorage.clear()