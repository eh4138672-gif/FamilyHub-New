const getSharesList = () => {
    try {
        const sharesRaw = localStorage.getItem('shares');
        return sharesRaw ? JSON.parse(sharesRaw) : [];
    } catch (e) {
        console.error("שגיאה בטעינת השיתופים מה-LocalStorage", e);
        return [];
    }
};

const saveShareToStorage = (newShare) => {
    try {
        const currentShares = getSharesList();
        currentShares.push(newShare);
        localStorage.setItem('shares', JSON.stringify(currentShares));
    } catch (e) {
        console.error("שגיאה בשמירת השיתוף ב-LocalStorage", e);
    }
};

const getLoggedInUserName = () => {
    try {
        const activeUserRaw = localStorage.getItem('activeUser');
        if (activeUserRaw) {
            const activeUser = JSON.parse(activeUserRaw);
            return activeUser.name || 'בן משפחה';
        }
    } catch (e) {
        console.error("שגיאה בקריאת המשתמש המחובר", e);
    }
    return 'בן משפחה';
};

const renderSharesList = () => {
    const container = document.getElementById('shares-container');
    if (!container) return;

    container.innerHTML = '';
    
    const shares = getSharesList();

    if (shares.length === 0) {
        container.innerHTML = `
            <p style="text-align: center; color: #999; grid-column: 1/-1; padding: 20px;">
                עדיין אין שיתופים משפחתיים. תהיו הראשונים לשתף!
            </p>
        `;
        return;
    }

    shares.slice().reverse().forEach(share => {
        const card = document.createElement('div');
        card.className = 'share-card';

        let badgeClass = 'badge-recipe';
        let badgeText = '🍳 מתכון משפחתי';

        if (share.category === 'update') {
            badgeClass = 'badge-update';
            badgeText = '📢 עדכון כללי';
        }

        card.innerHTML = `
            <div class="share-type ${badgeClass}">${badgeText}</div>
            <div class="share-body">
                <h4>${share.title || ''}</h4>
                <p>${share.description || ''}</p>
                <span class="share-author">הועלה ע"י: ${share.author || 'אנונימי'} • ${share.date || ''}</span>
            </div>
        `;
        container.appendChild(card);
    });
};

const processNewShare = (title, description, category) => {
    const today = new Date();
    const formattedDate = `${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`;
    const authorName = getLoggedInUserName();

    const newShareItem = {
        id: Date.now(), 
        title: title,
        description: description,
        author: authorName, 
        category: category,
        date: formattedDate
    };

    saveShareToStorage(newShareItem);
};

document.addEventListener('DOMContentLoaded', () => {
    renderSharesList();

    const modal = document.getElementById('share-modal');
    const openBtn = document.getElementById('add-share-btn');
    const closeBtn = document.querySelector('.close-btn');
    const shareForm = document.getElementById('share-form');

    if (openBtn && modal) {
        openBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }

    if (closeBtn && modal) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    if (shareForm) {
        shareForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const titleValue = document.getElementById('share-title').value;
            const descValue = document.getElementById('share-desc').value;
            const categoryValue = document.getElementById('share-category').value;

            processNewShare(titleValue, descValue, categoryValue);
            renderSharesList();

            shareForm.reset();
            if (modal) {
                modal.classList.remove('active');
            }
        });
    }
});