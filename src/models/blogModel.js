const { randomUUID } = require('crypto');

// Define a Blog class
class Blog {
    constructor(title, content, author) {
        this.id = randomUUID(); // Generate a UUID
        this.title = title;
        this.content = content;
        this.author = author;
        this.createdAt = new Date();
    }
}


module.exports = Blog;
