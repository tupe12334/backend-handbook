# The YouTube Express server playbook

Every junior knows that the first step to learn any new technology is Youtube or ChatGPT.

When I started my learning journey with Node.JS and Express there was no ChatGPT, so Youtube was practically the only option.

> Before I continue any further I would love to give a huge shoutout and to thanks all of the content creators/educators that working hard to create free learning content for everyone, they had been a critical part of my learning journey and I am sure that they are for many others as well.

I decided to go with a popular course by John Smilga, you can access the final codebase here:

> [https://github.com/john-smilga/node-express-course/tree/main/11-auth-workflow/final/server](https://github.com/john-smilga/node-express-course/tree/main/11-auth-workflow/final/server)

I looked for a popular, free course that expose a git repository with a final codebase, so We can follow along and learn.

Let start by looking at the codebase structure and understanding what is going on here.

We will focus on the backend part only and specifically about its structure and architecture.

After running the "tree" command we can see the following structure:

```plaintext
ofek@Ofeks-MacBook-Pro server % tree
.
├── app.js
├── controllers
│   ├── authController.js
│   ├── orderController.js
│   ├── productController.js
│   ├── reviewController.js
│   └── userController.js
├── db
│   └── connect.js
├── errors
│   ├── bad-request.js
│   ├── custom-api.js
│   ├── index.js
│   ├── not-found.js
│   ├── unauthenticated.js
│   └── unauthorized.js
├── middleware
│   ├── authentication.js
│   ├── error-handler.js
│   └── not-found.js
├── mockData
│   ├── orders.json
│   └── products.json
├── models
│   ├── Order.js
│   ├── Product.js
│   ├── Review.js
│   ├── temp.js
│   └── User.js
├── package-lock.json
├── package.json
├── Procfile
├── public
│   ├── browser-app.js
│   ├── index.html
│   └── uploads
│       ├── couch.jpeg
│       └── example.jpeg
├── README.MD
├── routes
│   ├── authRoutes.js
│   ├── orderRoutes.js
│   ├── productRoutes.js
│   ├── reviewRoutes.js
│   └── userRoutes.js
└── utils
    ├── checkPermissions.js
    ├── createTokenUser.js
    ├── index.js
    └── jwt.js

11 directories, 40 files
```

At first glance we can see that the codebase is structured in a common way, with separate folders for controllers, models, routes, middleware, and utilities.

This structure is called "N-Layer Architecture", in the architecture of the example provided, we can identify the following layers:

- **Presentation Layer**: This layer is responsible for handling HTTP requests and responses. In this codebase, the routes folder represents this layer, where each route file defines the endpoints and maps them to the corresponding controller functions.
- **Business Logic Layer**: This layer contains the core functionality and business rules of the application. The controllers folder represents this layer, where each controller file contains functions that handle the logic for each endpoint.
- **Data Access Layer**: This layer is responsible for interacting with the database. The models folder represents this layer, where each model file defines the schema and methods for interacting with the database.

This architecture helps to separate concerns and makes the codebase more maintainable and scalable.

You can find many YouTube tutorials that follow this architecture pattern

> E.g. [https://github.com/dmalvia/Express_MongoDB_Rest_API_Tutorial](https://github.com/dmalvia/Express_MongoDB_Rest_API_Tutorial)

Let's dive into the principles and concepts that we can learn from this codebase in the next chapters.

## TL;DR

- We provided an example of a YouTube express server codebase.
- The N-Layer Architecture pattern - A way to structure your codebase by separating concerns into different layers, by that we can make the codebase more maintainable and scalable.
