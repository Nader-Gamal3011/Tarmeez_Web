const login_form = document.getElementById("login-form");

login_form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username || !password) {
        Swal.fire({
            icon: 'warning',
            title: 'Warning',
            text: 'Please fill in both fields.',
            confirmButtonText: 'OK'
        });
        return;
    }

    axios.post("https://tarmeezacademy.com/api/v1/login", { username, password })
        .then((response) => {
            Swal.fire({
                icon: 'success',
                title: 'Login Successful',
                text: `Welcome, ${response.data.user.username}!`,
                confirmButtonText: 'Go to Homepage'
            }).then(() => {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("user", JSON.stringify(response.data.user));
                window.location.href = "index.html";
            });
        })
        .catch((error) => {
            Swal.fire({
                icon: 'error',
                title: 'Login Failed',
                text: error.response?.data?.message || 'An unexpected error occurred.',
                confirmButtonText: 'OK'
            });
        });
});
