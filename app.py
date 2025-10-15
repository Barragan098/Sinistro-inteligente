import os
from flask import Flask, render_template, request, jsonify, redirect, url_for
import json

# Inicializa a aplicação Flask
app = Flask(__name__)

# Configura o diretório para upload de arquivos
UPLOAD_FOLDER = 'uploads'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Garante que o diretório de uploads exista
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# --- Lógica de Negócio (Simulação de IA) ---

def analisar_documento(nome_arquivo: str) -> str:
    """
    Simula uma análise de IA para verificar se um documento é válido.
    A lógica é baseada no nome do arquivo.
    """
    nome = nome_arquivo.lower()
    # Se o nome do arquivo contiver "blur" ou "ilegivel", é inválido
    if "blur" in nome or "ilegivel" in nome:
        return "bad"
    # Caso contrário, é válido
    return "ok"

# --- Rotas da Aplicação ---

@app.route('/')
def index():
    """ Rota para a página inicial (login). """
    return render_template('index.html')

@app.route('/<perfil>/<sinistro_id>')
def dashboard(perfil, sinistro_id):
    """
    Rota genérica que renderiza o painel correto com base no perfil.
    Perfis válidos: 'segurado', 'corretora', 'seguradora', 'alertas'.
    """
    # Define os documentos necessários para o processo
    documentos = [
        {"id": "rg_cpf", "nome": "RG/CPF", "status": "pendente"},
        {"id": "cnh", "nome": "CNH", "status": "pendente"},
        {"id": "crlv", "nome": "CRLV (auto)", "status": "pendente"},
        {"id": "boletim", "nome": "Boletim de Ocorrência", "status": "pendente"},
        {"id": "comprovante_residencia", "nome": "Comprovante de Residência", "status": "pendente"},
        {"id": "aviso_sinistro", "nome": "Formulário de Aviso de Sinistro", "status": "pendente"},
        {"id": "fotos_dano", "nome": "Fotos do Dano", "status": "pendente"},
        {"id": "nota_fiscal", "nome": "Nota Fiscal", "status": "pendente"}
    ]

    # Renderiza o template correspondente ao perfil
    template_name = f"{perfil}.html"
    return render_template(template_name, sinistro_id=sinistro_id, documentos=json.dumps(documentos))

# --- API Endpoints (para interações com JS) ---

@app.route('/upload', methods=['POST'])
def upload_documento():
    """
    Endpoint para receber o upload de um documento,
    analisá-lo e retornar o status.
    """
    if 'documento' not in request.files:
        return jsonify({"error": "Nenhum arquivo enviado"}), 400

    file = request.files['documento']
    documento_id = request.form.get('documento_id')

    if file.filename == '':
        return jsonify({"error": "Nome de arquivo vazio"}), 400

    if file:
        # Analisa o nome do arquivo usando a IA simulada
        status = analisar_documento(file.filename)

        # Salva o arquivo no servidor (opcional, para simulação completa)
        # filename = secure_filename(file.filename)
        # file.path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        # file.save(file.path)

        # Retorna o resultado da análise
        return jsonify({
            "documento_id": documento_id,
            "nome_arquivo": file.filename,
            "status": status
        })

# --- Execução da Aplicação ---

if __name__ == '__main__':
    # Executa a aplicação em modo de debug
    app.run(debug=True, port=5000)
