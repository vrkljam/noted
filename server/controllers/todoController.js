const Todo = require("../models/Todo");

// GET ALL TODOS
const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.userId }).sort({
      createdAt: -1,
    });

    res.json(todos);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE TODO
const createTodo = async (req, res) => {
  try {
    const newTodo = new Todo({
      text: req.body.text,
      user: req.user.userId,
    });

    const savedTodo = await newTodo.save();

    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE TODO
const updateTodo = async (req, res) => {
  try {
    const updatedTodo = await Todo.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.userId,
      },
      {
        text: req.body.text,
        completed: req.body.completed,
      },
      { returnDocument: "after" },
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE TODO
const deleteTodo = async (req, res) => {
  try {
    const deletedTodo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.user.userId,
    });

    if (!deletedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({
      message: "Todo deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
};
