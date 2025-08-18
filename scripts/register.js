
const register_form = document.getElementById("register-form");

register_form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const name = document.getElementById('name').value.trim();
    const password = document.getElementById("password").value.trim();
    const imageProfile = document.getElementById("profileimage").files[0]

    if (!username || !password || !name || !imageProfile) {
        Swal.fire({
            icon: 'warning',
            title: 'Warning',
            text: 'Please fill in both fields.',
            confirmButtonText: 'OK'
        });
        return;
    }

    const formData = new FormData();
    formData.append("username", username)
    formData.append("name", name)
    formData.append("password", password)
    formData.append("image", imageProfile)

    axios.post("https://tarmeezacademy.com/api/v1/register", formData)
        .then((response) => {
            console.log(response)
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
