import express from 'express'

const app2 = express()

app2.use((_req, res) => {
  const span = `<span style="text-decoration: underline;">app2</span>`
  const heading = `<h1>This is an ${span}</h1>`;
  res.send(heading);
})

app2.listen(3000)