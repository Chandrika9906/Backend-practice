import Task from '../models/taskModel.js';
import User from '../models/userModel.js';

export const assignTask = async (req, res) => {
  const { title, description, userId } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user || user.role !== 'user') {
      return res.status(404).json({ msg: 'User not found or not a valid user role' });
    }

    const task = new Task({
      title,
      description,
      assignedTo: userId
    });

    await task.save();

    res.status(201).json({ msg: 'Task assigned successfully', task });
  } catch (error) {
    res.status(500).json({ msg: 'Server error', error });
  }
};
