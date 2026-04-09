const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const constitutionRoutes = require('./routes/constitution');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/constitution')
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB connection error:', err));

// Discussion Schema
const discussionSchema = new mongoose.Schema({
  user: { type: String, required: true },
  role: { type: String, required: true },
  topic: { type: String, required: true },
  replies: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  time: { type: String, default: 'Just now' }
});

const Discussion = mongoose.model('Discussion', discussionSchema);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', constitutionRoutes);

// Discussion routes
app.get('/api/discussions', async (req, res) => {
  try {
    const discussions = await Discussion.find().sort({ _id: -1 });
    res.json(discussions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch discussions' });
  }
});

app.post('/api/discussions', async (req, res) => {
  try {
    const { user, role, topic } = req.body;
    if (!user || !role || !topic) {
      return res.status(400).json({ error: 'Missing required fields: user, role, topic' });
    }
    const newDiscussion = new Discussion({ user, role, topic });
    await newDiscussion.save();
    res.status(201).json(newDiscussion);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create discussion' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Indian Constitution Platform Backend is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});