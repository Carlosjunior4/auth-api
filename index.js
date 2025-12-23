const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const SECRET_KEY = "chave_super_secreta_do_portfolio";
const users = []; // Banco de dados na memória (simulado)

// Rota de Teste
app.get("/", (req, res) => res.send("API de Autenticação funcionando! 🚀"));

// 1. Registrar Usuário
app.post("/register", async (req, res) => {
  const { username, password } = req.body;
  // Criptografa a senha antes de salvar
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ username, password: hashedPassword });
  res.status(201).json({ message: "Usuário criado!" });
});

// 2. Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Login falhou" });
  }

  // Gera o Token
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ token });
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
