from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Configuração de segurança (CORS) para permitir que o Front-end (porta 3000) 
# receba os dados do Back-end (porta 8000) sem o navegador bloquear.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Aqui é a rota principal "/" que o Front-end está chamando!
@app.get("/")
def read_root():
    return {"status": "sucesso", "mensagem": "Conexao estabelecida!"}