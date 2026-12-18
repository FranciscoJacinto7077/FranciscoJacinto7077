{
        const btn = document.getElementById('copy');
        btn.addEventListener('click', async () => {
            const email = document.getElementById('email').textContent;
            try {
                await navigator.clipboard.writeText(email);
                btn.textContent = 'Copied!';
            } catch {
                const r = document.createRange();
                r.selectNodeContents(document.getElementById('email'));
                getSelection().removeAllRanges(); getSelection().addRange(r);
                btn.textContent = 'Selected — press Ctrl+C';
            }
            setTimeout(() => btn.textContent = 'Copy email', 2000);
        });
    }
