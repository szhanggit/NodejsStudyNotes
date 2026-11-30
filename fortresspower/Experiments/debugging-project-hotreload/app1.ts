import express from 'express'

const app1 = express()

app1.use((_req, res) => {
  const span = `<span style="text-decoration: underline;">app1</span>`
  const heading = `<h1>This is an ${span}</h1>`;
  res.send(heading);
})

app1.listen(3000)