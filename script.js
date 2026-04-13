// getting posts from api

let loading = document.getElementById("loading");
let error = document.getElementById("error");
let posts = document.getElementById("posts");

fetch("https://jsonplaceholder.typicode.com/posts")
.then(function(response){
    if(!response.ok){
        throw new Error("Network error");
    }
    return response.json();
})
.then(function(data){
    loading.style.display = "none";

    for(let i = 0; i < data.length; i++){
        let post = data[i];

        let card = document.createElement("div");
        card.className = "post-card";

        card.innerHTML =
            "<span class='badge'>Post #" + post.id + "</span>" +
            "<h3>" + post.title + "</h3>" +
            "<p>" + post.body + "</p>";

        posts.appendChild(card);
    }
})
.catch(function(err){
    loading.style.display = "none";
    error.innerHTML = "Oops! Failed to load posts.";
});
