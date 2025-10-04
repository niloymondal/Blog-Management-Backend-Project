# Blog Management Backend

Simple blog backend project using Node.js & Express.  
Stores data in memory (no database).


## API Endpoints

- **Create Blog** → `POST /api/blogs/create`
  - `{ "title": "Post 1", "content": "Hello World", "author": "Niloy" }`
- **Get All Blogs** → `GET /api/blogs`
- **Get Blog by ID** → `GET /api/blogs/:id`
- **Update Blog** → `PUT /api/blogs/update/:id`
  - `{ "title": "Updated", "content": "New Content" }`
- **Delete Blog** → `DELETE /api/blogs/delete/:id`
