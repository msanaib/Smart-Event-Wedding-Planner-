const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('./userschema');
const app = express();
const PORT = process.env.PORT || 9001;

app.use(bodyParser.json());

app.use(cors({
  origin: '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204,
}));

// Define your API routes
app.post('/users', async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });

    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    const savedUser = await User.create({
      name: req.body.name,
      contactNumber: req.body.contactNumber,
      address: req.body.address,
      email: req.body.email,
      password: req.body.password,
    });

    res.json(savedUser);
  } catch (error) {
    console.error('Error during user creation:', error);
    res.status(500).json({ error: 'User creation failed' });
  }
});

app.post('/users/login', async (req, res) => {
  const { email, password } = req.body;


  const user = await User.findOne({ email });

  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }


  const token = jwt.sign({ userId: user._id }, 'yourSecretKey', {
    expiresIn: '2h',
  });

  res.status(200).json({ token });
});


app.get('/users/count', async (req, res) => {
  try {
    const count = await User.countDocuments({});
    res.status(200).json({ count });
  } catch (error) {
    console.error('Error counting users:', error);
    res.status(500).json({ error: 'Error counting users' });
  }
});


app.get('/users', async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json(users);
  } catch (error) {
    console.error('Error during fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.get("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const user = await User.findById(id);

    if (user) {
      res.json(user);
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error('Error during fetching a user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});





mongoose.connect('mongodb://127.0.0.1:27017/UserDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('Database connected.');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to the database:', error);
  });






/*

app.delete("/users/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await User.findByIdAndDelete(id);

    if (deletedUser) {
      res.json({ msg: "User Deleted", deletedUser: deletedUser });
    } else {
      res.sendStatus(404);
    }
  } catch (error) {
    console.error('Error during deleting user:', error);
    res.status(500).json({ error: 'Deletion failed' });
  }
});



app.put("/users/:id", async (req, res) => {
try {
  const id = req.params.id;

  const updatedUser = await User.findByIdAndUpdate(id, req.body, { new: true });

  if (updatedUser) {
    res.json({ msg: "Updated Successfully", user: updatedUser });
  } else {
    res.sendStatus(404);
  }
} catch (error) {
  console.error('Error during updating user:', error);
  res.status(500).json({ error: 'Update failed' });
}
});*/