function addIdea() {
    const title = document.getElementById("title").value;
    const desc = document.getElementById("desc").value;
    const category = document.getElementById("category").value;

    if (title === "" || desc === "") return;

    const idea = {
        title,
        desc,
        category,
        likes: 0,
        comments: []
    };

    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
    ideas.push(idea);

    localStorage.setItem("ideas", JSON.stringify(ideas));

    displayIdeas();

    document.getElementById("title").value = "";
    document.getElementById("desc").value = "";
}

function displayIdeas() {
    const container = document.getElementById("ideas-container");
    container.innerHTML = "";

    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

    ideas.sort((a, b) => b.likes - a.likes);

    ideas.forEach((idea, index) => {
        const div = document.createElement("div");
        div.className = "idea-card";

        let commentsHTML = "";
        idea.comments.forEach((c, i) => {
            commentsHTML += `
                <p>💬 ${c}
                <button onclick="deleteComment(${index}, ${i})">❌</button>
                </p>
            `;
        });

        div.innerHTML = `
            <h3>${idea.title}</h3>
            <small>📁 ${idea.category}</small>
            <p>${idea.desc}</p>

            <button class="like-btn" onclick="likeIdea(${index})">
                ❤️ ${idea.likes}
            </button>

            <button class="delete-btn" onclick="deleteIdea(${index})">
                🗑 Delete
            </button>

            <div class="comments">
                ${commentsHTML}
            </div>

            <input type="text" id="comment-${index}" placeholder="Write a comment...">
            <button onclick="addComment(${index})">Post Comment</button>
        `;

        container.appendChild(div);
    });
}

function likeIdea(index) {
    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
    ideas[index].likes++;

    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas();
}

function deleteIdea(index) {
    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
    ideas.splice(index, 1);

    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas();
}

function addComment(index) {
    const input = document.getElementById(`comment-${index}`);
    const text = input.value;

    if (text === "") return;

    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
    ideas[index].comments.push(text);

    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas();
}

function deleteComment(ideaIndex, commentIndex) {
    let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
    ideas[ideaIndex].comments.splice(commentIndex, 1);

    localStorage.setItem("ideas", JSON.stringify(ideas));
    displayIdeas();
}

displayIdeas();