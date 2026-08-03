# Personal Blog SBA

A responsive, client-side web application for creating, reading, updating, and deleting blog posts with persistent storage and form validation.

## Project Description

This project is a dynamic single-page web application designed for personal blog management. Users can create new blog posts, edit existing entries, 
and delete unwanted posts. All data is saved in the browser's `localStorage`, allowing post persistence across page reloads and browser sessions without relying on an external backend server.

## Reflection & Challenges Faced

### Development Process & Key Learnings
During the development of this application, I focused on building a clean, event-driven JavaScript structure.

To be honest, this assignment was quite hard for me because of the tricky logic behind it. 
It wasn't just about writing simple JavaScript, but about connecting many actions together: reading inputs, updating arrays, saving to `localStorage`, changing form modes (Create vs. Edit), and keeping the UI in sync. 

It took a lot of step-by-step thinking to get everything working smoothly without breaking other features, but going through this process helped me truly understand how data flows in a web app.

### Challenges & How I Overcame Them

1. **Managing State between "Create" and "Edit" Modes:**
   * *Challenge:* Initially, handling both new post creation and updating an existing post in a single form caused overlapping logic and unnecessary duplicate entries.
   * *Solution:* I implemented a hidden `<input id="postId">` field. When a user clicks "Edit", the target post's ID is loaded into this hidden input.
     Upon form submission, the code checks whether `postId.value` exists: if present, it updates the existing object; otherwise, it creates a new post.

2. **Data Type Mismatches with IDs:**
   * *Challenge:* When filtering or finding posts by ID, strict comparisons (`===`) failed because DOM data attributes (`dataset.id`) and input values return strings, while generated IDs (`Date.now()`) are stored as numbers.
   * *Solution:* I standardized ID extraction using the unary plus operator (`+event.target.dataset.id` / `+postId.value`) to explicitly convert string inputs into numbers before searching the array.

