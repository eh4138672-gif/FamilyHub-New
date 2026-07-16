const countUsers = () => {
    const storedUsers = localStorage.getItem('users');
    const usersArray = storedUsers ? JSON.parse(storedUsers) : [];
    return usersArray.length;
}
const users = [
    {
        id: 1,
        name: "אסתי הוכמן",
        email: "eh4138672@gmail.com",
        password: "1234",
        dateOfBirth: "13/03/2007",
        codeFamily: "121",
        typeofUser: "admin"
    }
]
const events = [
    {
        id: 1,
        name: "יום הולדת",
        date: "13/03/2024",
        description: "יום הולדת של אמא , הרבה מזל טוב (:",
        familyCode: "121"
    },
    {
        id: 2,
        name: "קמפינג בצפון",
        date: "18/07/2026",
        description: "טיול קמפינג בצפון עם כל המשפחה",
        familyCode: "121"
    }
]
const payments = [
    {
        id: 1,
        amount: "250",
        date: "13/03/2024",
        familyCode: "121",
        paidBy: "יוסי הוכמן",
        paymentFor: "יום הולדת"
    }
]
const families = [
    {
        id: 121,
        name: "משפחה יערי"
    }
]
const shares = [
    {
        id: 1,
        name: "מתכון לעוגה גבינה נדירה",
        sharedBy: "אסתי הוכמן",
        familyCode: "121",
        date: "13/06/2026"
    }
]