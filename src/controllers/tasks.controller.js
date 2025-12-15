const Task = require('../models/task.model');

exports.findAll = (req, res) => {
    const data = Task.findAll();
    res.status(200).json(data);
}

// exports.addTask = (req, res) => {
//     const title = req.body.title;
//     // const createdTask = Task.create(Task);
//     const createdTask = Task.addTask(Task);
//     res.status(201).json(createdTask);
// }

exports.addTask = (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ message: 'El título es requerido' });
    }
    const updatedTasks = Task.addTask(title);
    const createdTask = updatedTasks[updatedTasks.length - 1];
    res.status(201).json(createdTask);
}

// exports.removeTask = (req, res) => {
//     const id = req.params.id;
//     const ok = Task.removeTask(id);
//     if (!ok) {
//         return res.status(404).json({message: 'Tarea no encontrada'});
//     }
//     res.status(204).json({message: 'Tarea eliminada'});
// }

exports.removeTask = (req, res) => {
    const id = req.params.id;
    const ok = Task.removeTask(id);
    if (!ok) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    res.status(204).send();
}

exports.searchTask = (req, res) => {
    const id = req.params.id;
    const task= Task.searchTask(id);
    if (!task) {
        res.status(404).json({ message: 'Tarea no encontrada' });
    }
    return res.status(200).json(task);
}

exports.updateTitle = (req, res) => {
    const { id } = req.params;
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ message: 'El título es requerido' });
    }
    const updateTitle = Task.updateTitle(id, { title });
    if (!updateTitle) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    res.status(200).json(updateTitle);
};

exports.toggleCompleted = (req, res) => {
    const { id } = req.params;
    const task = Task.searchTask(id);
    if (!task) {
        return res.status(404).json({ message: 'Tarea no encontrada' });
    }
    const newStatus = !task.completed;
    const toggleCompleted = Task.toggleCompleted(id, { completed: newStatus });
    res.status(200).json(toggleCompleted);
};