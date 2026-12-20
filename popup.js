document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('injectBtn');
    const input = document.getElementById('robuxAmount');

    input.addEventListener('input', (e) => {
        let val = e.target.value.replace(/[^0-9]/g, '');
        if (val) {
            e.target.value = parseInt(val, 10).toLocaleString('en-US');
        } else {
            e.target.value = '';
        }
    });

    btn.addEventListener('click', () => {
        const val = input.value.replace(/[^0-9]/g, '');
        if (!val) return;
        
        btn.textContent = 'INJECTING...';
        btn.style.opacity = '0.7';
        
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            if (tabs[0] && tabs[0].url.includes("roblox.com")) {
                chrome.tabs.sendMessage(tabs[0].id, {
                    action: "inject_robux", 
                    amount: val
                }, function(response) {
                    btn.textContent = 'INJECTED!';
                    btn.style.background = '#00b06f'; 
                    setTimeout(() => {
                        window.close();
                    }, 1000);
                });
            } else {
                btn.textContent = 'OPEN ROBLOX FIRST!';
                btn.style.background = '#ff4d4d';
                setTimeout(() => {
                    btn.textContent = 'INJECT';
                    btn.style.background = 'linear-gradient(90deg, #b542ff, #00a2ff)';
                }, 2000);
            }
        });
    });
});
