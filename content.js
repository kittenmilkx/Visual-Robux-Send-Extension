let isInjected = false;

const ROBUX_SVG_PATH = `<path fill-rule="evenodd" clip-rule="evenodd" d="M82,17.72A19.94,19.94,0,0,1,92,35V65.08A19.92,19.92,0,0,1,82,82.33L56,97.39a19.94,19.94,0,0,1-19.91,0L10,82.33A19.91,19.91,0,0,1,0,65.08V35A19.93,19.93,0,0,1,10,17.72L36,2.67A19.89,19.89,0,0,1,56,2.67ZM39.53,9.5,14.13,24.17a12.92,12.92,0,0,0-6.46,11.2V64.69a12.93,12.93,0,0,0,6.46,11.2l25.4,14.66a12.93,12.93,0,0,0,12.93,0l25.4-14.66a12.93,12.93,0,0,0,6.46-11.2V35.37a12.92,12.92,0,0,0-6.46-11.2L52.46,9.5a12.93,12.93,0,0,0-12.93,0ZM51.3,17.7l20,11.56a10.64,10.64,0,0,1,5.32,9.21V61.6a10.61,10.61,0,0,1-5.32,9.2l-20,11.57a10.61,10.61,0,0,1-10.62,0l-20-11.57a10.6,10.6,0,0,1-5.31-9.2V38.47a10.63,10.63,0,0,1,5.31-9.21l20-11.56a10.61,10.61,0,0,1,10.62,0ZM34.5,61.53h23v-23h-23Z"/>`;

const ROBUX_ICON_SVG_SMALL = `<svg viewBox="0 0 92 101" fill="currentColor" style="width: 14px; height: 14px; flex-shrink: 0;">${ROBUX_SVG_PATH}</svg>`;

const ROBUX_ICON_SVG_MAIN = `<svg viewBox="0 0 92 101" fill="currentColor" style="width: 32px; height: 32px; flex-shrink: 0;">${ROBUX_SVG_PATH}</svg>`;

const HEADER_P_ICON = `<svg viewBox="0 0 26 28" fill="currentColor" style="width: 24px; height: 24px; flex-shrink: 0; margin-right: 8px;"><path d="M10.855.561a4.382 4.382 0 0 1 4.29 0l8.71 4.908A4.17 4.17 0 0 1 26 9.094v9.814a4.169 4.169 0 0 1-2.145 3.625l-8.71 4.907-.252.131a4.385 4.385 0 0 1-3.786 0l-.252-.13-2.837-1.6A2.001 2.001 0 0 1 7 24.1V10.001a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4a1 1 0 0 1 0-2h4v-7H9v14.098l2.837 1.598a2.382 2.382 0 0 0 2.326 0l8.711-4.908A2.168 2.168 0 0 0 24 18.908V9.094a2.17 2.17 0 0 0-1.126-1.882l-8.71-4.908a2.383 2.383 0 0 0-2.327 0L3.126 7.211A2.169 2.169 0 0 0 2 9.094v9.814c0 .757.414 1.48 1.126 1.882l.364.205a1.001 1.001 0 0 1-.981 1.743l-.364-.205A4.169 4.169 0 0 1 0 18.908V9.094a4.16 4.16 0 0 1 1.901-3.478l.244-.147 8.71-4.907z"/></svg>`;

function updateAllRobuxSpans(oldBalanceStr, newBalanceFormatted) {
    if (!oldBalanceStr) return;

    let toUpdate = [];
    document.querySelectorAll('.font-builder-extended, [id*="robux"], [id*="Robux"], .rbx-text-navbar-right, .text-label-medium.content-emphasis').forEach(el => {
        if (el.id === 'nav-robux-amount' || el.id === 'nav-robux-balance') return;
        if (el.children.length > 0) return;
        
        let textNum = el.textContent.trim().replace(/[^0-9]/g, '');
        if (textNum === oldBalanceStr) {
            toUpdate.push(el);
        }
    });

    toUpdate.forEach(el => {
        el.textContent = newBalanceFormatted;
    });
}

function injectIntoModal(modalContainer, friendName, avatarUrl) {
    let modalBody = modalContainer.querySelector('.modal-body') || modalContainer.querySelector('.popover-body') || modalContainer;
    
    if (modalBody.querySelector('.rbx-inline-content')) return;

    let modalHeader = modalContainer.querySelector('.modal-header, .popover-header');
    let originalHeaderDisplay = '';
    
    if (!modalHeader) {
        const headers = Array.from(modalContainer.querySelectorAll('h1, h2, h3, h4, .modal-title, [class*="title"]'));
        const sendRobuxHeader = headers.find(h => h.textContent.includes('Send Robux'));
        if (sendRobuxHeader && sendRobuxHeader.parentElement) {
            modalHeader = sendRobuxHeader.parentElement;
        }
    }
    
    if (modalHeader) {
        originalHeaderDisplay = modalHeader.style.display || '';
        modalHeader.style.display = 'none';
    }

    let userRobuxSpan = document.getElementById('nav-robux-amount') || document.querySelector('#nav-robux-balance, [id*="robux-amount"], [id*="RobuxAmount"], .rbx-text-navbar-right[id*="robux"]');
    const userRobux = userRobuxSpan ? userRobuxSpan.textContent.trim() : '0';
    let currentBalanceStr = userRobux.replace(/[^0-9]/g, '');
    let currentBalanceNum = parseInt(currentBalanceStr, 10) || 0;

    Array.from(modalBody.children).forEach(child => {
        child.style.display = 'none';
    });

    const content = document.createElement('div');
    content.className = 'rbx-inline-content';

    const customHeader = document.createElement('div');
    customHeader.className = 'rbx-custom-header';
    customHeader.innerHTML = `
        <div class="rbx-custom-header-title">
            ${HEADER_P_ICON} Send Robux
        </div>
        <div class="rbx-custom-header-balance">
            <div style="display: flex; align-items: center; gap: 4px;">${ROBUX_ICON_SVG_SMALL} <span>${userRobux}</span></div>
            <button type="button" class="rbx-custom-close-btn" title="Close">&times;</button>
        </div>
    `;
    
    const scrollable = document.createElement('div');
    scrollable.className = 'rbx-inline-scrollable';

    const avatar = document.createElement('img');
    avatar.className = 'rbx-inline-avatar';
    avatar.src = avatarUrl || 'https://tr.rbxcdn.com/38c6edcb50633730ff4cf39df885e927/150/150/AvatarHeadshot/Png';
    
    const name = document.createElement('div');
    name.className = 'rbx-inline-name';
    name.textContent = friendName;

    const inputContainer = document.createElement('div');
    inputContainer.className = 'rbx-inline-input-container';

    const iconWrapper = document.createElement('div');
    iconWrapper.className = 'rbx-inline-input-icon';
    iconWrapper.innerHTML = ROBUX_ICON_SVG_MAIN;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'rbx-inline-input';
    input.placeholder = '0';
    
    const grid = document.createElement('div');
    grid.className = 'rbx-quick-select-grid';
    
    const amounts = [25, 50, 100, 200];
    let buttons = [];

    const updateActiveButton = (val) => {
        let numericVal = parseInt(val.replace(/[^0-9]/g, ''), 10);
        buttons.forEach((btn, idx) => {
            if (amounts[idx] === numericVal) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    const updateInputWidth = () => {
        let val = input.value.replace(/[^0-9]/g, '');
        if (val !== '') {
            val = parseInt(val, 10).toLocaleString('en-US');
        }
        input.value = val;
        const len = Math.max(1, input.value.length);
        input.style.width = `calc(${len}ch + 5px)`;
        updateActiveButton(input.value);
    };

    input.addEventListener('input', updateInputWidth);

    inputContainer.appendChild(iconWrapper);
    inputContainer.appendChild(input);

    amounts.forEach(amount => {
        const btn = document.createElement('button');
        btn.className = 'rbx-quick-btn';
        btn.innerHTML = `${ROBUX_ICON_SVG_SMALL} <span>${amount}</span>`;
        btn.onclick = () => {
            input.value = amount.toString();
            updateInputWidth();
            input.focus();
        };
        buttons.push(btn);
        grid.appendChild(btn);
    });

    scrollable.appendChild(avatar);
    scrollable.appendChild(name);
    scrollable.appendChild(inputContainer);
    scrollable.appendChild(grid);

    const footer = document.createElement('div');
    footer.className = 'rbx-inline-footer';

    const sendBtn = document.createElement('button');
    sendBtn.className = 'rbx-inline-send-btn';
    sendBtn.textContent = 'Send';
    
    const closeEverything = () => {
        document.dispatchEvent(new KeyboardEvent('keydown', {
            key: 'Escape',
            code: 'Escape',
            keyCode: 27,
            which: 27,
            bubbles: true
        }));

        if (modalHeader) {
            modalHeader.style.display = originalHeaderDisplay;
        }

        let originalCloseBtn = modalContainer.querySelector('.close, .modal-close, button.close') || modalContainer.closest('.modal, .popover')?.querySelector('.close, button.close');
        if (originalCloseBtn) {
            originalCloseBtn.dispatchEvent(new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                view: window
            }));
        }

        let rootModal = modalContainer.closest('.modal, .popover') || modalContainer;
        rootModal.style.display = 'none';

        document.querySelectorAll('[class*="backdrop"]').forEach(el => el.remove());
        
        document.body.classList.remove('modal-open');
        document.body.style.paddingRight = '';
        document.body.style.overflow = '';

        setTimeout(() => {
            content.remove();
            Array.from(modalBody.children).forEach(child => {
                child.style.display = '';
            });
        }, 50);
    };

    const closeBtn = customHeader.querySelector('.rbx-custom-close-btn');
    closeBtn.onclick = () => {
        closeEverything();
    };

    sendBtn.onclick = () => {
        const val = input.value.replace(/[^0-9]/g, '');
        const numVal = parseInt(val, 10);
        if (!val || numVal <= 0) return;
        
        grid.style.display = 'none';
        sendBtn.style.display = 'none';
        
        input.disabled = true;

        const actionsRow = document.createElement('div');
        actionsRow.className = 'rbx-inline-actions-row';

        const cancelBtn = document.createElement('button');
        cancelBtn.className = 'rbx-inline-cancel-btn';
        cancelBtn.textContent = 'Cancel';

        const confirmBtn = document.createElement('button');
        confirmBtn.className = 'rbx-inline-confirm-btn';
        confirmBtn.textContent = 'Confirm';

        cancelBtn.onclick = () => {
            closeEverything();
        };

        confirmBtn.onclick = () => {
            confirmBtn.classList.add('confirming');
            confirmBtn.textContent = 'Confirming...';
            confirmBtn.disabled = true;
            cancelBtn.disabled = true;

            setTimeout(() => {
                let newBalanceNum = Math.max(0, currentBalanceNum - numVal);
                let newBalanceStr = newBalanceNum.toLocaleString('en-US');

                if (userRobuxSpan) {
                    userRobuxSpan.textContent = newBalanceStr;
                }

                updateAllRobuxSpans(currentBalanceStr, newBalanceStr);

                closeEverything();
            }, 1500);
        };

        actionsRow.appendChild(cancelBtn);
        actionsRow.appendChild(confirmBtn);

        footer.insertBefore(actionsRow, footer.querySelector('.rbx-inline-footer-text'));
    };

    const footerText = document.createElement('div');
    footerText.className = 'rbx-inline-footer-text';
    footerText.textContent = 'Robux are sent instantly with no fees';

    footer.appendChild(sendBtn);
    footer.appendChild(footerText);

    content.appendChild(customHeader);
    content.appendChild(scrollable);
    content.appendChild(footer);

    modalBody.appendChild(content);

    setTimeout(() => {
        input.focus();
        updateInputWidth();
    }, 100);
}

document.addEventListener('click', function(e) {
    if (!isInjected) return;

    let modalContainer = e.target.closest('.modal-content, [role="dialog"], .popover-content');
    
    if (!modalContainer) {
        let modalHeaders = document.querySelectorAll('h1, h2, h3, .modal-title, .title, [class*="title"]');
        let hasSendRobuxTitle = Array.from(modalHeaders).some(h => 
            h.textContent.includes('Send Robux') && h.getBoundingClientRect().width > 0
        );
        if (!hasSendRobuxTitle) return;
        
        modalContainer = e.target.closest('div[style*="position: absolute"], div[style*="position: fixed"]');
        if (!modalContainer) return;
    } else {
        if (!modalContainer.textContent.includes("Send Robux")) return;
    }

    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.closest('button')) return;

    let row = e.target.closest('li, a, [role="button"], [class*="item"], [class*="row"]');
    
    if (row) {
        let rawText = row.textContent.trim().replace(/\s+/g, ' ');
        let friendName = "";
        
        let parts = rawText.split('@');
        friendName = parts[0].trim();
        
        if (!friendName && parts.length > 1) {
            friendName = parts[1].trim();
        }

        if (friendName.length > 50) {
            friendName = friendName.substring(0, 50) + "...";
        }

        let avatarImg = row.querySelector('img');
        let avatarUrl = avatarImg ? avatarImg.src : '';

        if (e.target.closest('.rbx-inline-content')) return;

        if (!friendName || !avatarUrl) {
            return;
        }

        e.preventDefault();
        e.stopPropagation();
        
        injectIntoModal(modalContainer, friendName, avatarUrl);
    }
}, true);

chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === "inject_robux") {
        isInjected = true;
        let amt = request.amount;
        let formattedAmt = parseInt(amt, 10).toLocaleString('en-US');

        let topNav = document.getElementById('nav-robux-amount');
        let currentBalanceStr = topNav ? topNav.textContent.trim().replace(/[^0-9]/g, '') : '';

        if(topNav) topNav.textContent = formattedAmt;

        let sideNav = document.getElementById('nav-robux-balance');
        if(sideNav) sideNav.textContent = formattedAmt;

        updateAllRobuxSpans(currentBalanceStr, formattedAmt);

        let modalHeaderBalance = document.querySelector('.rbx-custom-header-balance span');
        if (modalHeaderBalance) {
            modalHeaderBalance.textContent = formattedAmt;
        }

        sendResponse({success: true});
    }
});
