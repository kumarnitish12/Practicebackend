const express = require('express');
const cors = require('cors');


const app = express();
app.use(cors())

const port = process.env.PORT || 3000;
app.get('/', (req, res)=>{
    res.send("server is ready");
});

app.get('/api/jokes',(req,res)=>{
    const jokes =[
  {
    "id": 1,
    "title": "Dark Mode",
    "joke": "Why do programmers prefer dark mode? Because light attracts bugs."
  },
  {
    "id": 2,
    "title": "JavaScript Broke",
    "joke": "Why did the JavaScript developer go broke? Because he used up all his cache."
  },
  {
    "id": 3,
    "title": "Java vs C#",
    "joke": "Why do Java developers wear glasses? Because they don’t C#."
  },
  {
    "id": 4,
    "title": "Light Bulb",
    "joke": "How many programmers does it take to change a light bulb? None. It’s a hardware problem."
  },
  {
    "id": 5,
    "title": "Computer Cold",
    "joke": "Why did the computer catch a cold? Because it left its Windows open."
  }
];
    res.send(jokes);
})

app.listen(port,'0.0.0.0',()=>{
    console.log(`server is running at port ${port}`)
})
