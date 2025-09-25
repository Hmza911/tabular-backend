const express = require("express");
const cors = require("cors");

const app = express();

const dotenv = require("dotenv");
dotenv.config();

app.use(cors());
app.use(express.json());

const port = process.env.PORT || 3001;
const host = process.env.HOST;
const VERSION = process.env.VERSION;

const users = [
    {
        rank: "1",
        name: "Muhammad Hamza",
        city: "Lahore",
        age: 23,
        friends: 4,
        xp_level: 3,
        badge: "Gold"
    },
    {
        rank: "2",
        name: "alyan",
        city: "kohat",
        age: 23,
        friends: 4,
        xp_level: 5,
        badge: "Gold"
    },
    {
        rank: "3",
        name: "Muhammad ali",
        city: "Lahore",
        age: 30,
        friends: 1,
        xp_level: 1,
        badge: "Gold"
    },
    {
        rank: "4",
        name: "aliya ",
        city: "pindi",
        age: 19,
        friends: 4,
        xp_level: 3,
        badge: "Gold"
    }
]

// endpoints
app.get(`${VERSION}/`, (req, res) => {
    const { search_by_name } = req.query;

    if (search_by_name) {
        const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(search_by_name.toLowerCase()));
        return res
        .status(200)
        .json({
            status: 200,
            status_code: "HTTP_200_OK",
            message: "Users retrieved successfully.",
            data: filteredUsers
        });
    }

    res
    .status(200)
    .json({
        status: 200,
        status_code: "HTTP_200_OK",
        message: "Users retrieved successfully.",
        data: users
    })
});

app.delete(`${VERSION}/`, (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({
      status: 400,
      status_code: "HTTP_400_BAD_REQUEST",
      message: "User ID is required.",
    });
  }

  // find user index by rank
  const index = users.findIndex((user) => user.rank === id);

  if (index === -1) {
    return res.status(404).json({
      status: 404,
      status_code: "HTTP_404_NOT_FOUND",
      message: "User not found.",
    });
  }

  // delete user
  users.splice(index, 1);

  res.status(200).json({
    status: 200,
    status_code: "HTTP_200_OK",
    message: "User deleted successfully.",
    data: users,
  });
});

// add method for post
app.post(`${VERSION}/`, (req, res) => {
  const { name, city, age, friends, xp_level, badge } = req.body;

  if (!name || !city || !age) {
    return res.status(400).json({
      status: 400,
      status_code: "HTTP_400_BAD_REQUEST",
      message: "Name, city, and age are required."
    });
  }

  const newUser = {
    rank: (users.length + 1).toString(),
    name,
    city,
    age,
    friends: friends || 0,
    xp_level: xp_level || 0,
    badge: badge || ""
  };

  users.push(newUser);

  return res.status(201).json({
    status: 201,
    status_code: "HTTP_201_CREATED",
    message: "User added successfully.",
    data: newUser
  });
});



app.listen(port, () => {
    console.log(`Server listening on ${host}:${port}`);
});