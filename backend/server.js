
import express from "express"
const app = express()

app.get("/", (req, res)=>{
    res.send("Server is ready")
})

app.get("/api/jokes", (req, res)=>{
    const jokes = [
  {
    "id": 1,
    "title": "Programmer Joke",
    "content": "Why do programmers prefer dark mode? Because light attracts bugs!"
  },
  {
    "id": 2,
    "title": "Math Joke",
    "content": "Why was the math book sad? It had too many problems."
  },
  {
    "id": 3,
    "title": "Dad Joke",
    "content": "I told my wife she should embrace her mistakes... She gave me a hug."
  },
  {
    "id": 4,
    "title": "Computer Joke",
    "content": "Why was the computer cold? It forgot to close its Windows."
  },
  {
    "id": 5,
    "title": "Work Joke",
    "content": "Why don’t scientists trust atoms? Because they make up everything!"
  }
    ]
    res.send(jokes) ;
})

const port = process.env.PORT || 3000;

app.listen(port, ()=>{
    console.log(`server at http://localhost:${port}`);
})