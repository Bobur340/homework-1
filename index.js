const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

let todos = [
    { id: 1, text: "read the book (at least 5 pages)", done: false },
    { id: 2, text: "buy dog food", done: true },
    { id: 3, text: "call my parents", done: false },
    { id: 4, text: "clean my working place", done: false },
    { id: 5, text: "kill Bill", done: true }
];
console.log("salom");

// --- Asosiy sahifa ---
app.get("/", (req, res) => {
   
});

// --- Yangi task qo‘shish ---
app.post("/", (req, res) => {
    res.json({ message: "salom" });


    const newTodo = {
        id: Date.now(),
        text: req.body.task,
        done: false
    };
    todos.push(newTodo);
    res.redirect("/");
});

// --- Checkbox ]
app.post("/toggle/:id", (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    res.redirect("/");
});

//  Update
app.post("/update/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const newText = req.body.text;
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
    );
    res.redirect("/");
});
//  Delete
app.post("/delete/:id", (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(todo => todo.id !== id);
    res.redirect("/");
});


app.post("/removeChecked", (req, res) => {
    todos = todos.filter(todo => !todo.done);
    res.redirect("/");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Server running on port ${PORT}`);
});


