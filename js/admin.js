document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === 'password123') {
        window.location.href = 'menu.html';
    } else {
        document.getElementById('error-msg').textContent = "Invalid credentials. Try again.";
    }
});