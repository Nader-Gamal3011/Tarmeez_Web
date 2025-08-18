function setUI() {
    const login_btns = document.getElementById("login-btns");
    const logout_btns = document.getElementById("logout-btns");
    const createPost = document.getElementById("create-post");

    if (localStorage.getItem("token") == null) {
        login_btns.style.setProperty("display", "flex", "important");
        logout_btns.style.setProperty("display", "none", "important");
        if (createPost != null) {
            createPost.style.setProperty("display", "none", "important");
        }
    } else {
        login_btns.style.setProperty("display", "none", "important");
        logout_btns.style.setProperty("display", "flex", "important");
        if (createPost != null) {
            createPost.style.setProperty("display", "block", "important");
        }
        document.getElementById("login-name").textContent =
            JSON.parse(localStorage.getItem("user")).username;
        const userData = JSON.parse(localStorage.getItem("user"));
        const imageProfile = Object.keys(userData.profile_image).length === 0 ? "images/avatar.avif" : userData.profile_image;;
        document.getElementById("user-image").src = imageProfile;
    }
}




// Logout function
function handleLogout() {
    Swal.fire({
        title: 'Are you sure?',
        text: "You will be logged out of your account.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, log me out',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUI();
            Swal.fire({
                icon: 'success',
                title: 'Logged Out',
                text: 'You have successfully logged out.',
                confirmButtonColor: '#3085d6',
                confirmButtonText: 'OK'
            });
        }
        setTimeout(() => {
            window.location.reload();
        }, 2000)
    });
}



function displayLoader(show = true) {
    const loader = document.getElementById("loaders");
    if (show) {
        loader.style.display = "block"
    } else {
        loader.style.display = "none"
    }
}

