const express = require('express');
const app = express();
const employees = require('#db/employees').default;

console.log("EMPLOYEES:", employees);

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.send("Hello employees!");
});

app.get('/employees', (req, res) => {
    res.send(employees);
});

app.get('/employees/random', (req, res) => {
    const employee = employees[Math.floor(Math.random() * employees.length)];
    res.send(employee);
});

app.get('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(e => e.id === id);

    if (!employee) {
        return res.status(404).send("Employee not found");
    }

    res.send(employee);
});

app.use((err, req, res, next) => {
    res.status(500).send("Sorry! Something went wrong :(");
});

module.exports = app;