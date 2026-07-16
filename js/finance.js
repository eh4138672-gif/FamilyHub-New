const activeUser = JSON.parse(localStorage.getItem("activeUser")) || null;

document.addEventListener('DOMContentLoaded', () => {
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const addActionForm = document.getElementById('addActionForm');

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => {
            modalOverlay.style.display = 'block';
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modalOverlay.style.display = 'none';
        });
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', (event) => {
            if (event.target === modalOverlay) {
                modalOverlay.style.display = 'none';
            }
        });
    }

    if (addActionForm) {
        addActionForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const data = Object.fromEntries(new FormData(e.target));

            addToPayments(data);

            alert('הפעולה נשמרה בהצלחה!');

            modalOverlay.style.display = 'none';
            e.target.reset(); 
        });
    }
});

const addToPayments = (item) => {
    const { actionType, actionDesc, actionAmount } = item;

    const newPayment = {
        id: Math.floor(Math.random() * 1000),
        amount: actionAmount,
        type: actionType,
        date: new Date().toLocaleDateString('he-IL'),
        familyCode: activeUser ? activeUser.codeFamily : "000",
        paidBy: activeUser ? activeUser.name : "אורח",
        paymentFor: actionDesc
    };

    const nowPayments = JSON.parse(localStorage.getItem('payments')) || [];
    nowPayments.push(newPayment);
    localStorage.setItem('payments', JSON.stringify(nowPayments));

    initDashboard();
}

const updatePaymentsTable = () => {
    const nowPayments = JSON.parse(localStorage.getItem('payments')) || [];
    const paymentsTableBody = document.getElementById('table');
    paymentsTableBody.innerHTML = '';

    nowPayments.forEach(payment => {
        const row = document.createElement('tr');

        row.style.borderBottom = '1px solid #EAEAEA';

        const isInc = payment.type === 'income' || payment.isIncome;
        const typeText = isInc ? 'הכנסה' : 'הוצאה';
        const typeColor = isInc ? '#008B95' : '#F45B69';

        row.innerHTML = `
            <td style="padding: 16px 12px; color: #555; text-align: right; white-space: nowrap;">${payment.date}</td>
            <td style="padding: 16px 12px; color: #333; font-weight: 500; text-align: right;">${payment.paidBy}</td>
            <td style="padding: 16px 12px; color: #666; text-align: right;">${payment.paymentFor}</td>
            <td style="padding: 16px 12px; color: ${typeColor}; font-weight: 600; text-align: right;">${typeText}</td>
            <td style="padding: 16px 12px; font-weight: bold; color: #333; text-align: right;">₪${parseFloat(payment.amount).toLocaleString()}</td>
        `;
        paymentsTableBody.appendChild(row);
    });
};
const updateSummaryCards = () => {
    const storedPayments = localStorage.getItem('payments');
    const paymentsArray = storedPayments ? JSON.parse(storedPayments) : [];

    let totalIncomes = 0;
    let totalExpenses = 0;

    paymentsArray.forEach(payment => {
        const amount = parseFloat(payment.amount) || 0;

        // מיון דינמי לפי השדה ששמרנו בטופס
        if (payment.type === 'income') {
            totalIncomes += amount;
        } else {
            totalExpenses += amount;
        }
    });

    const totalBalance = totalIncomes - totalExpenses;

    // עדכון האלמנטים במסך במידה והם קיימים
    const incomesEl = document.getElementById('totalIncomes');
    const expensesEl = document.getElementById('totalExpenses');
    const balanceEl = document.getElementById('totalBalance');

    if (incomesEl) incomesEl.innerText = `₪${totalIncomes.toLocaleString()}`;
    if (expensesEl) expensesEl.innerText = `₪${totalExpenses.toLocaleString()}`;
    if (balanceEl) balanceEl.innerText = `₪${totalBalance.toLocaleString()}`;
};

const updateChartData = (currentMonthBudget, currentMonthActual) => {
    // בדיקה ש-budgetChart קיים ומוגדר בדף (Chart.js)
    if (typeof budgetChart !== 'undefined' && budgetChart) {
        budgetChart.data.datasets[0].data = [currentMonthBudget]; // עמודת תקציב/הכנסות
        budgetChart.data.datasets[1].data = [currentMonthActual]; // עמודת הוצאות בפועל
        budgetChart.update();
    }
};

const initDashboard = () => {
    const storedPayments = localStorage.getItem('payments');
    const paymentsArray = storedPayments ? JSON.parse(storedPayments) : [];

    let totalIncomes = 0;
    let totalExpenses = 0;

    paymentsArray.forEach(payment => {
        const amount = parseFloat(payment.amount) || 0;
        if (payment.type === 'income') {
            totalIncomes += amount;
        } else {
            totalExpenses += amount;
        }
    });

    // הרצת כל העדכונים יחד עם הנתונים האמיתיים
    updateSummaryCards();
    updatePaymentsTable();
    updateChartData(totalIncomes, totalExpenses);
};

// הפעלה ראשונית של כל הלוח ברגע שהעמוד נטען
document.addEventListener('DOMContentLoaded', initDashboard);