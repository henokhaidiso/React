import './App.css';

function App() {
  return (
    <div>
      <header>
        <div className="container">
          <h1>My Blog</h1>
          <nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <article>
          <h2>My First Blog Post</h2>
          <p>This is the content of my first blog post. Welcome to my blog! Hope you enjoy reading it.</p>
          <p>
            <strong>Author:</strong> John Doe <br />
            <strong>Date:</strong> 2025-10-23
          </p>
        </article>

        <section className="comments">
          <h3>Comments</h3>
          <form>
            <textarea placeholder="Add your comment here"></textarea>
            <br />
            <button type="submit">Submit</button>
          </form>

          <div className="comment">
            <h4>Existing comments:</h4>
            <ul>
              <li>Comment 1</li>
              <li>Comment 2</li>
              <li>Comment 3</li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 My Blog. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
