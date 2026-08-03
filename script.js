const form = document.getElementById('form-container');
const titleInput = document.getElementById('title');
const contentText = document.getElementById('content');
const titleError = document.getElementById('titleError');
const contentError = document.getElementById('contentError');
const submitBtn = document.getElementById('submit-btn');
const postsList = document.querySelector('.main-list');
const postId = document.getElementById('postId');



let posts = JSON.parse(localStorage.getItem('posts')) || [];

function renderPosts () {
    postsList.innerHTML = '';
    posts.forEach(post => {
        let postItem = document.createElement('li');
        postItem.innerHTML = `
        <div class="post-text">
            <h2>${post.title}</h2>
            <p>${post.content}</p>
        </div>
        <div class="post-btns">
            <button class="edit-btn" data-id="${post.id}"><i class="fa-regular fa-pen-to-square"></i></button>
            <button class="delete-btn" data-id="${post.id}">Delete</button>
        </div>
        `;
        postsList.append(postItem);
    });   

}

postsList.addEventListener("click", (event) => {
    if (event.target.classList.contains('delete-btn')) {
        const idToDelete = + event.target.dataset.id;
        posts = posts.filter(post => post.id !== idToDelete);
        localStorage.setItem('posts', JSON.stringify(posts));
        renderPosts();
    }
})

postsList.addEventListener("click", (event) => {
    const editBtn = event.target.closest('.edit-btn');

    if (editBtn) {
        const idInput = +editBtn.dataset.id;
        const currentPost = posts.find(post => post.id === idInput);

        if (currentPost) {
            titleInput.value = currentPost.title;
            contentText.value = currentPost.content;
            postId.value = currentPost.id
            submitBtn.textContent = "Save";
        }
    }
})


form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (titleInput.value.trim() === "") {
        titleError.textContent = titleInput.validationMessage;
    } else {
        titleError.textContent = "";
    }

    if (contentText.value.trim() === "") {
        contentError.textContent = contentText.validationMessage;
    } else {
        contentError.textContent = "";
    }

    if (!form.checkValidity()) {
        return;
    }


    if (postId.value) {
        const targetPost = posts.find(post => post.id === +postId.value);

        if (targetPost) {
            targetPost.title = titleInput.value;
            targetPost.content = contentText.value;
        }

        postId.value = "";
        submitBtn.textContent = "Submit";
    } else {
        const newPost = {
            id: Date.now(),
            title: titleInput.value,
            content: contentText.value
        }

        posts.push(newPost);
    }


    renderPosts();
    form.reset();
    localStorage.setItem('posts', JSON.stringify(posts));
})

renderPosts();


