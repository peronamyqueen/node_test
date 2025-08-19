const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.write("Nikita pidor");
    res.end();
  }
  if (req.url === "/about") {
    res.write("Pro Nekita");
    res.end();
  }
  res.end(`
<h1>Oops!</h1>
<p>Sosi yaica</p>
`);
});
server.listen(3000);
