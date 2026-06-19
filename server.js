const express = require('express');
const app = express();

app.use(express.json()); // yeh middleware POST request ka JSON body parse karega

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server chal raha hai: http://localhost:${PORT}`);
});

let tasks = [
  { id: 1, title: "Learn Express", completed: false },
  { id: 2, title: "Build API", completed: false }
];

app.get('/', (req, res) => {
  res.send('The API is running! Go to /tasks to view the data.');
});

// Sab tasks return karo
app.get('/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// Ek specific task return karo
app.get('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task nahi mila" });
  }
  res.status(200).json(task);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body;

  // Validation: agar title nahi diya to error do
  if (!title) {
    return res.status(400).json({ error: "Title required hai" });
  }

  const newTask = {
    id: tasks.length + 1,
    title: title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask); // 201 = Created
});