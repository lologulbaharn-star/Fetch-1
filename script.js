const postsContainer = document.getElementById('postsContainer');
const postForm = document.getElementById('postForm');
const loading = document.getElementById('loading');
const apiURL = 'https://jsonplaceholder.typicode.com/posts';


async function fetchPosts() {
    loading.innerHTML = "✨ جاري تحميل الأفكار..."; 
    try {
        const response = await fetch(`${apiURL}?_limit=5`); 
        const posts = await response.json(); 
        loading.innerHTML = ""; 
        posts.forEach(post => renderPost(post));
    } catch (error) {
        loading.innerHTML = "⚠️ فشل في الاتصال بالخادم";
    }
}


function renderPost(post) {
    const div = document.createElement('div'); 
    div.className = 'post-card'; 
    
    div.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
        <div class="actions">
            <button class="btn edit-btn" onclick="updatePost(${post.id}, this.closest('.post-card'))">✏️ تعديل</button>
            <button class="btn delete-btn" onclick="deletePost(${post.id}, this.closest('.post-card'))">🗑️ حذف</button>
        </div>`;

    postsContainer.prepend(div); 
}


postForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    const titleInput = document.getElementById('titleInput');
    const bodyInput = document.getElementById('bodyInput');

    const submitBtn = e.target.querySelector('button');
    submitBtn.innerText = "جاري النشر...";
    submitBtn.disabled = true;

    try {
        const response = await fetch(apiURL, {
            method: 'POST', 
            body: JSON.stringify({ title: titleInput.value, body: bodyInput.value, userId: 1 }), 
            headers: { 'Content-type': 'application/json; charset=UTF-8' }
        });

        if (response.ok) {
            const newPost = await response.json();
            renderPost(newPost); 
            postForm.reset(); 
        }
    } catch (err) {
        alert("خطأ: لم يتم النشر");
    } finally {
        submitBtn.innerText = "نشر الآن";
        submitBtn.disabled = false;
    }
});


async function deletePost(id, element) {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا المنشور؟")) {
        element.style.transform = "scale(0.9)";
        element.style.opacity = "0";
        
        setTimeout(async () => {
            await fetch(`${apiURL}/${id}`, { method: 'DELETE' });
            element.remove(); 
        }, 300);
    }
}


function updatePost(id, element) {
    const titleEl = element.querySelector('h3');
    const newTitle = prompt("تعديل العنوان:", titleEl.innerText);
    if (newTitle && newTitle.trim() !== "") {
        titleEl.innerText = newTitle;
    }
}

fetchPosts();