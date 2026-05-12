const http = require("http");

const servidor = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  res.end(`
    <!DOCTYPE html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>Atividade Docker</title>
      </head>
      <body>
        <h1>Atividade Docker com Node.js</h1>

        <p>
          Docker é uma ferramenta usada para executar aplicações em containers.
          Ele ajuda a padronizar o ambiente da aplicação e facilita a execução
          em diferentes computadores.
        </p>

        <h2>Comandos Docker</h2>

        <ul>
          <li>docker --version</li>
          <li>docker run hello-world</li>
          <li>docker build -t nome-da-imagem .</li>
          <li>docker ps</li>
          <li>docker images</li>
        </ul>
      </body>
    </html>
  `);
});

servidor.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
