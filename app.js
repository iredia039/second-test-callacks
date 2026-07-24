async function gettingPosts() {
  try {
    let answer = await fetch('https://jsonplaceholder.typicode.com/posts');

    if (!answer.ok) {
      throw new Error(`Something went wrong: ${answer.status}`);
    }

    let posts = await answer.json();

    let container = document.getElementById('posts');

    posts.forEach(post => {
      let postHolder = document.createElement('div');
      postHolder.textContent = post.title;
    //   postHolder.style.flex
      container.appendChild(postHolder);
    });

  } catch (error) {
    console.log('Error fetching posts:', error.message);

    let container = document.getElementById('posts');
    container.textContent = 'Failed to load posts, try again later.';
  }
}

gettingPosts();