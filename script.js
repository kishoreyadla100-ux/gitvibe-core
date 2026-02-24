async function checkVibe() {
    const input = document.getElementById('usernameInput');
    const username = input.value.trim();
    if (!username) return;

    const btn = document.getElementById('searchBtn');
    btn.innerText = "Analyzing...";
    
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        // This will tell you if GitHub is blocking you
        if (response.status === 403) {
            btn.innerText = "Check Vibe";
            return alert("🚫 BLOCKED: GitHub API limit reached. Please wait 60 minutes or use a VPN.");
        }
        
        if (!response.ok) throw new Error('User not found');

        const user = await response.json();
        const repoRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
        const repos = await repoRes.json();

        // Update the UI...
        document.getElementById('userName').innerText = user.name || user.login;
        document.getElementById('vibeResult').classList.remove('hidden');
        btn.innerText = "Check Vibe";

    } catch (err) {
        console.error("Kishore Grow Apps Debug:", err);
        alert("Error: " + err.message);
        btn.innerText = "Check Vibe";
    }
}