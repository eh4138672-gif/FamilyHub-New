const registerForm = document.querySelector('form');

registerForm.onsubmit = (e) => {
    e.preventDefault();

    const name = registerForm.name.value;
    const password = registerForm.password.value;
    const typeofUser = registerForm.typeofUser.value;
    const dateOfBirth = registerForm.dateOfBirth.value;
    const codeFamily = registerForm.codeFamily.value;
    const email = registerForm.email.value;

    function isValidEmail(email) {
        const emailRejex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRejex.test(email);
    }

    const storedUsers = localStorage.getItem('users');
    const usersArray = storedUsers ? JSON.parse(storedUsers) : [];

    const isUserExists = usersArray.some(user => user.name === name);

    if (isUserExists) {
        alert('השם הזה כבר רשום במערכת! מעביר אותך להתחברות...');
        window.location.href = '../index.html';
    } else {
        if (!isValidEmail(email)) {
            alert("invalid email!!");
        }
        usersArray.push({ id: countUsers() + 1, name: name, password: password, typeofUser: typeofUser, dateOfBirth: dateOfBirth, codeFamily: codeFamily, email: email });
        localStorage.setItem('users', JSON.stringify(usersArray));

        alert('ההרשמה בוצעה בהצלחה! מעביר אותך לעמוד הבית...');
        window.location.href = '../html/home.html';
    }
};

