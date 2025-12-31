async function checkAvailability() {
    const username = document.getElementById('username').value.trim();
    const resultDiv = document.getElementById('result');

    if (!username) {
        resultDiv.innerHTML = "Please enter a username.";
        resultDiv.className = "result-box";
        return;
    }

    resultDiv.innerHTML = "Checking...";
    resultDiv.className = "result-box loading";

    try {
        // GitHub API endpoint
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (response.status === 404) {
            // 404 means the user does not exist -> Available
            resultDiv.innerHTML = `✅ <strong>${username}</strong> is available!`;
            resultDiv.className = "result-box available";
        } else if (response.status === 200) {
            // 200 means the user exists -> Taken
            resultDiv.innerHTML = `❌ <strong>${username}</strong> is already taken.`;
            resultDiv.className = "result-box taken";
        } else {
            resultDiv.innerHTML = "Error checking. Try again later.";
            resultDiv.className = "result-box";
        }
    } catch (error) {
        resultDiv.innerHTML = "Network error. Please check your connection.";
        resultDiv.className = "result-box";
    }
}

// Enter key പ്രസ് ചെയ്താൽ സെർച്ച് വർക്ക് ആകാൻ
document.getElementById('username').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        checkAvailability();
    }
});
