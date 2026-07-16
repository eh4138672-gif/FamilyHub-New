const currentUser = (nameInput, passwordInput) => {
    const storedUsers = localStorage.getItem('users');
    const usersArray = storedUsers ? JSON.parse(storedUsers) : [];

    for (const user of usersArray) {
        if (user.name && user.name.toLowerCase() === nameInput.toLowerCase().trim() && user.password === passwordInput) {
            return user;
        }
    }
    return null;
};

const loginUser = (name, password) => {
    const user = currentUser(name, password);

    if (user && user.name) {
        localStorage.setItem('activeUser', JSON.stringify(user));

        alert(`ברוך הבא, ${user.name}!`);

        window.location.href = 'html/home.html';
    } else {
        alert("שם משתמש או סיסמה שגויים");
    }
};

document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('loginName').value;
    const password = document.getElementById('loginPassword').value;
    loginUser(name, password);
};