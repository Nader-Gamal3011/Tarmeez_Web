
let currentPage = 1;

let isLoading = false;

// ***********  a pagination ****************** //


window.addEventListener("scroll", () => {
    const endOfPage = window.innerHeight + window.scrollY >= document.body.offsetHeight - 10;
    if (endOfPage && !isLoading) {
        isLoading = true;

        // أضف loader
        const loader = document.createElement("div");
        loader.id = "loading-indicator";
        loader.style.cssText = "text-align:center; padding:20px;";
        loader.innerHTML = `<div class="spinner-border text-primary" role="status"></div>`;
        body_cards.appendChild(loader);

        window.scrollBy({ top: 50, behavior: "smooth" });

        currentPage += 1;
        displayPosts(`https://tarmeezacademy.com/api/v1/posts`, currentPage)
            .then(() => {
                loader.remove();
                isLoading = false;
            });
    }
});



let body_cards = document.querySelector(".body");

function displayPosts(url, page = 1) {
    displayLoader(true)
    return axios.get(`${url}?limit=20&page=${page}`)
        .then((res) => {
            const data = res.data.data;

            if (page === 1) {
                body_cards.innerHTML = "";
            }

            data.forEach(post => {
                let profileImage = (typeof post.author.profile_image === "string" && post.author.profile_image.trim() !== "")
                    ? post.author.profile_image
                    : "images/avatar.avif";

                let postImage = (typeof post.image === "string" && post.image.trim() !== "")
                    ? post.image
                    : "images/pexels.jpg";

                let postTitle = (typeof post.title === "string" && post.title.trim() !== "")
                    ? post.title
                    : "Untitled Post";

                let postBody = (typeof post.body === "string" && post.body.trim() !== "")
                    ? post.body
                    : "No content available.";

                let validEdit = JSON.parse(localStorage.getItem("user"))?.id == post.author.id;
                let editBtn = ``;
                let deleteBtn = ``;
                if (validEdit) {
                    editBtn = ` <button type="button" class="btn btn-secondary" 
                            onclick="editPostBtnClicked('${encodeURIComponent(JSON.stringify(post))}')">
                            Edit
                        </button>`
                    deleteBtn = ` <button type="button" class="btn btn-danger" 
                            onclick="deletePostBtnClicked(${post.id})">
                            Delete
                        </button>`
                }
                let card = `
                    <div class="card shadow mb-3">
                        <div class="card-header d-flex align-items-center justify-content-between">
                            <div class = "d-flex align-items-center gap-3">
                                <img src="${profileImage}" class="rounded-circle" onclick="displayUserInfo(${post.author.id})" style= "cursor: pointer"">
                                <h6>${post.author.username}</h6>
                            </div>
                            <div>
                                ${editBtn}
                                ${deleteBtn}
                            </div>
                        </div>
                        <div class="card-body" onclick="displayPostDetails(${post.id})" style="cursor:pointer">
                            <img src="${postImage}" class="w-100" >
                            <span class="just-time">${post.created_at}</span>
                            <h5 class="card-title">${postTitle}</h5>
                            <p class="card-text pb-3">${postBody}</p>
                        </div>
                        <div class="footer-card d-flex align-items-center gap-1">
                            <i class="fa-solid fa-pen"></i>
                            <h6>(${post.comments_count}) comments</h6>
                        </div>
                    </div>
                `;
                body_cards.insertAdjacentHTML("beforeend", card);
            });
        })
        .catch((error) => {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: `Error: ${error.message}`,
                confirmButtonColor: '#d33',
                confirmButtonText: 'OK'
            });
        }).finally(() => {
            displayLoader(false);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    setUI();
    displayPosts(`https://tarmeezacademy.com/api/v1/posts`, currentPage);
});



function createNewPost() {
    const postTitle = document.getElementById('postTitle').value;
    const postBody = document.getElementById('postBody').value;
    const postImage = document.getElementById('postImage').files[0];
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("image", postImage);
    formData.append("body", postBody);
    formData.append("title", postTitle);

    let url = `https://tarmeezacademy.com/api/v1/posts`;
    let isEdit = false;

    const inputHiddenValue = document.getElementById("changeModalFun").value;
    if (inputHiddenValue != "" && inputHiddenValue != null) {
        url = `https://tarmeezacademy.com/api/v1/posts/${inputHiddenValue}`;
        formData.append("_method", "put");
        isEdit = true;
    }

    // Loading Alert
    Swal.fire({
        title: isEdit ? 'Updating Post...' : 'Creating Post...',
        text: isEdit ? 'Please wait while your post is being updated.' : 'Please wait while your post is being created.',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    axios.post(url, formData, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
        .then((response) => {
            closeModal("create-new-post");
            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: isEdit ? 'Your post has been updated successfully!' : 'Your post has been created successfully!'
            });
            setTimeout(() => {
                window.location.reload();
            }, 2000);
        })
        .catch((error) => {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: (isEdit ? "Failed to update post: " : "Failed to create post: ") + (error.response?.data?.message || error.message)
            });
        });
}


// Modal to create new post start

function closeModal(id) {
    const modalElement = document.getElementById(id);
    const modalInstance = bootstrap.Modal.getInstance(modalElement);
    modalInstance.hide();
}


// Modal to create new post end



//  Function to display post details 


function displayPostDetails(id) {
    window.location.href = `postDetails.html?id=${id}`;
}




function editPostBtnClicked(encodedPost) {
    const post = JSON.parse(decodeURIComponent(encodedPost));


    const postTitle = post.title || "";

    const postBody = post.body || "";

    const inputHidden = document.getElementById("changeModalFun");

    inputHidden.value = post.id;

    const Modal = document.getElementById('create-new-post');
    const modalHeader = document.getElementById("exampleModalLabel");
    modalHeader.textContent = "Edit Post";
    const modalBtn = document.getElementById("submit-request");
    modalBtn.textContent = "Update";

    document.getElementById("postTitle").value = postTitle;

    document.getElementById("postBody").value = postBody;

    let myModal = new bootstrap.Modal(Modal, {});
    myModal.toggle();
}



function addNewPostBtnClicked() {

    const Modal = document.getElementById('create-new-post');
    const modalHeader = document.getElementById("exampleModalLabel");
    modalHeader.textContent = "Creat New Post";
    const modalBtn = document.getElementById("submit-request");
    modalBtn.textContent = "Create";


    document.getElementById("postTitle").value = "";

    document.getElementById("postBody").value = "";

    let myModal = new bootstrap.Modal(Modal, {});
    myModal.toggle();
}


function deletePostBtnClicked(postId) {
    const token = localStorage.getItem("token");

    Swal.fire({
        title: 'Are you sure?',
        text: "This post will be permanently deleted!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!',
        cancelButtonText: 'Cancel'
    }).then((result) => {
        if (result.isConfirmed) {

            // Show loading while deleting
            Swal.fire({
                title: 'Deleting...',
                text: 'Please wait while the post is being deleted.',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            axios.delete(`https://tarmeezacademy.com/api/v1/posts/${postId}`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            })
                .then((response) => {
                    Swal.fire({
                        icon: 'success',
                        title: 'Deleted!',
                        text: 'The post has been deleted successfully.'
                    });
                    setTimeout(() => {
                        window.location.reload();
                    }, 2000);
                })
                .catch((error) => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: error.response?.data?.message || "Failed to delete the post."
                    });
                });
        }
    });
}


function displayUserInfo(userId) {
    window.location.href = `Profile.html?id=${userId}`;
}
function displayLoader(show = true) {
    const loader = document.getElementById("loaders");
    if (show) {
        loader.style.display = "block"
    } else {
        loader.style.display = "none"
    }
}
