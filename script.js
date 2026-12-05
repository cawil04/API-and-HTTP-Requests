// exercise one
async function getPosts() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        const posts = await response.json();

        console.log(posts);
    } catch (error) {
        console.log("Error fetching posts:", error);
    }
}
getPosts();

// exercise two

async function createPost() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "Learning JavaScript API",
                    body: "I am practicing POST requests using Fetch API.",
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const newPost = await response.json();

        console.log(newPost);

    } catch (error) {
        console.log("Error creating post:", error);
    }
}

createPost();

// exercise three

async function updatePost() {
    try {
        // PUT Request
        const putResponse = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    id: 1,
                    title: "Updated JavaScript Post",
                    body: "This post has been completely replaced using PUT.",
                    userId: 1
                })
            }
        );

        if (!putResponse.ok) {
            throw new Error(`PUT Error: ${putResponse.status}`);
        }

        const putData = await putResponse.json();

        console.log("PUT Response:", putData);

        // PATCH Request
        const patchResponse = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "Updated Title Using PATCH"
                })
            }
        );

        if (!patchResponse.ok) {
            throw new Error(`PATCH Error: ${patchResponse.status}`);
        }

        const patchData = await patchResponse.json();

        console.log("PATCH Response:", patchData);

    } catch (error) {
        console.log("Error updating post:", error);
    }
}

updatePost();

// exercise four

async function deletePost() {
    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        console.log("Status Code:", response.status);
        console.log("Post deleted successfully!");

    } catch (error) {
        console.log("Error deleting post:", error);
    }
}

deletePost();
