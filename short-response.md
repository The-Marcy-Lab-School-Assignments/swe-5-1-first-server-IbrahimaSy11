# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:

When a server is “listening,” it means the server is running and waiting for incoming HTTP requests from a client like a browser. The **host** is the address where the server is located, such as a domain name or IP address. The **port** is the number that tells the computer which specific application should receive the request, like port 8080. **localhost** refers to your own computer, so when you go to `http://localhost:8080`, you are connecting to a server running on your own machine.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

In `http.createServer((req, res) => { ... })`, **req** is the request object and it contains information about what the client is asking for. For example, `req.method` shows whether it is a GET request, and `req.url` shows the path the user is trying to access. **res** is the response object and it is used to send data back to the client. For example, `res.writeHead()` sets the status code and headers, and `res.end()` sends the response body and finishes the request.

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

Routing is the process of deciding how the server should respond based on the request’s method and URL. In `node:http`, you implement routing by checking `req.method` and `req.url` (or parsing it with the `URL` constructor) and using `if` statements to match different routes. For example, if the method is GET and the path is `/api/joke`, the server sends back a joke. It is important to use `return` after calling `res.end()` because once the response is sent, you do not want the rest of the code to continue running and possibly try to send another response.
