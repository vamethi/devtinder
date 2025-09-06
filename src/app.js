const express = require('express');
const port = 1988
const app = express();

app.use("/test",(req, res)=> {
  // Middleware logic here
  res.send('Hello World from Express server!');
})

app.use("/hello",(req, res)=> {
  // Middleware logic here
  res.send('Hello World!');
})


app.listen(port, () => {
  console.log('Server is running on port ' + port);
});

module.exports = app;
