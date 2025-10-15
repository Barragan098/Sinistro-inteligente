// Aguarda o carregamento completo do DOM para executar o script
document.addEventListener('DOMContentLoaded', () => {

    // --- VARIÁVEIS GLOBAIS E INICIALIZAÇÃO ---

    // Obtém o ID do sinistro da URL (ex: /segurado/12345 -> 12345)
    const pathParts = window.location.pathname.split('/');
    const sinistroId = pathParts.pop() || pathParts.pop(); // Pega o último elemento não vazio
    const perfil = pathParts.pop();

    // Chave única para o localStorage baseada no ID do sinistro
    const storageKey = `sinistro_${sinistroId}_documentos`;

    // --- FUNÇÕES AUXILIARES ---

    /**
     * Recupera os dados do localStorage ou inicializa com os dados do servidor.
     * @returns {Array} A lista de documentos.
     */
    function getDocumentData() {
        const storedData = localStorage.getItem(storageKey);
        // Se houver dados no localStorage, usa eles. Senão, usa os dados passados pelo Flask.
        return storedData ? JSON.parse(storedData) : window.documentos || [];
    }

    /**
     * Salva os dados no localStorage.
     * @param {Array} data - A lista de documentos a ser salva.
     */
    function saveDocumentData(data) {
        localStorage.setItem(storageKey, JSON.stringify(data));
    }

    /**
     * Exibe uma notificação (toast) na tela.
     * @param {string} message - A mensagem a ser exibida.
     * @param {string} type - 'success' ou 'error'.
     */
    function showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toast-message');
        if (!toast || !toastMessage) return;

        toastMessage.textContent = message;
        toast.className = `fixed bottom-5 right-5 text-white py-2 px-4 rounded-lg shadow-lg transition-opacity duration-300`; // Reset classes
        toast.classList.add(type === 'success' ? 'bg-sicredi-green' : 'bg-red-500');

        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000); // Esconde após 3 segundos
    }

    // --- LÓGICA DE RENDERIZAÇÃO ---

    /**
     * Renderiza a lista de documentos para o perfil do Segurado.
     */
    function renderSeguradoView() {
        const docList = document.getElementById('document-list');
        const progressBar = document.getElementById('progress-bar');
        if (!docList) return;

        const data = getDocumentData();
        docList.innerHTML = ''; // Limpa a lista antes de renderizar
        let approvedCount = 0;

        data.forEach(doc => {
            let statusIcon, statusColor, statusText;
            switch (doc.status) {
                case 'ok':
                    statusIcon = '✅';
                    statusColor = 'text-green-600';
                    statusText = 'Aprovado';
                    approvedCount++;
                    break;
                case 'bad':
                    statusIcon = '⚠️';
                    statusColor = 'text-red-600';
                    statusText = 'Ilegível / Inválido';
                    break;
                default:
                    statusIcon = '📄';
                    statusColor = 'text-gray-500';
                    statusText = 'Pendente';
            }

            const docElement = `
                <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div>
                        <p class="font-semibold">${doc.nome}</p>
                        <p class="text-sm ${statusColor}">${statusIcon} ${statusText}</p>
                        ${doc.fileName ? `<p class="text-xs text-gray-500">Arquivo: ${doc.fileName}</p>` : ''}
                    </div>
                    <button data-doc-id="${doc.id}" data-doc-name="${doc.nome}" class="upload-btn bg-sicredi-green text-white px-4 py-2 rounded-lg text-sm">
                        ${doc.status === 'pendente' ? 'Enviar' : 'Reenviar'}
                    </button>
                </div>
            `;
            docList.innerHTML += docElement;
        });

        // Atualiza a barra de progresso
        const progress = Math.round((approvedCount / data.length) * 100);
        progressBar.style.width = `${progress}%`;
        progressBar.textContent = `${progress}%`;

        // Adiciona listeners aos botões de upload
        document.querySelectorAll('.upload-btn').forEach(btn => {
            btn.addEventListener('click', () => openUploadModal(btn.dataset.docId, btn.dataset.docName));
        });
    }

    /**
     * Renderiza a lista de documentos para o perfil da Corretora.
     */
    function renderCorretoraView() {
        const docList = document.getElementById('document-list-corretora');
        const progressBar = document.getElementById('progress-bar');
        const progressText = document.getElementById('progress-text');
        const releaseButton = document.getElementById('release-button');
        if (!docList) return;

        const data = getDocumentData();
        docList.innerHTML = '';
        let approvedCount = 0;

        data.forEach(doc => {
             let statusIcon, statusColor, statusText;
            switch (doc.status) {
                case 'ok':
                    statusIcon = '✅';
                    statusColor = 'text-green-600';
                    statusText = 'Aprovado';
                    approvedCount++;
                    break;
                case 'bad':
                    statusIcon = '⚠️';
                    statusColor = 'text-red-600';
                    statusText = 'Ilegível / Inválido';
                    break;
                default:
                    statusIcon = '📄';
                    statusColor = 'text-gray-500';
                    statusText = 'Pendente';
            }

            const docElement = `
                <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <p class="font-medium">${doc.nome}</p>
                    <span class="text-sm font-semibold ${statusColor}">${statusText}</span>
                </div>
            `;
            docList.innerHTML += docElement;
        });

        const progress = Math.round((approvedCount / data.length) * 100);
        progressBar.style.width = `${progress}%`;
        progressText.textContent = `${progress}%`;

        // Habilita o botão de liberar se todos os docs estiverem OK
        if (progress === 100) {
            releaseButton.disabled = false;
        } else {
            releaseButton.disabled = true;
        }
    }

    /**
     * Renderiza a visão da Seguradora.
     */
    function renderSeguradoraView() {
        // A lógica aqui seria mais complexa, talvez buscando dados do "pacote liberado"
        // Para a demo, vamos simular com base no localStorage
        const docList = document.getElementById('document-list-seguradora');
        const progressBar = document.getElementById('progress-bar-seguradora');
        const statusText = document.getElementById('status-text-seguradora');
        const requestButton = document.getElementById('request-info-button');
        if (!docList) return;

        // Verifica se o pacote foi liberado (simulado)
        const isReleased = localStorage.getItem(`sinistro_${sinistroId}_released`) === 'true';

        if (isReleased) {
            const data = getDocumentData();
            docList.innerHTML = '';
            let approvedCount = 0;

            data.forEach(doc => {
                 if (doc.status === 'ok') approvedCount++;
                 const docElement = `
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <p>${doc.nome}</p>
                        <span class="font-semibold text-green-600">✅ Recebido</span>
                    </div>
                `;
                docList.innerHTML += docElement;
            });

            const progress = Math.round((approvedCount / data.length) * 100);
            progressBar.style.width = `${progress}%`;
            progressBar.textContent = `${progress}%`;
            statusText.textContent = "Pacote de documentos recebido e em análise.";
            requestButton.disabled = false;
        }
    }

    // --- LÓGICA DE UPLOAD ---

    const modal = document.getElementById('upload-modal');
    const uploadForm = document.getElementById('upload-form');
    const cancelBtn = document.getElementById('cancel-upload');

    function openUploadModal(docId, docName) {
        if (!modal) return;
        document.getElementById('modal-doc-id').value = docId;
        document.getElementById('modal-doc-name').textContent = docName;
        modal.classList.remove('hidden');
    }

    function closeUploadModal() {
        if (!modal) return;
        uploadForm.reset();
        modal.classList.add('hidden');
    }

    if (uploadForm) {
        uploadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(uploadForm);

            try {
                const response = await fetch('/upload', {
                    method: 'POST',
                    body: formData
                });

                if (!response.ok) throw new Error('Falha no upload');

                const result = await response.json();

                // Atualiza os dados no localStorage
                const data = getDocumentData();
                const docIndex = data.findIndex(d => d.id === result.documento_id);
                if (docIndex !== -1) {
                    data[docIndex].status = result.status;
                    data[docIndex].fileName = result.nome_arquivo;
                }
                saveDocumentData(data);

                // Renderiza novamente a view e mostra notificação
                renderSeguradoView();
                closeUploadModal();

                if(result.status === 'ok') {
                    showToast('Documento aprovado com sucesso!');
                } else {
                    showToast('Documento inválido. Por favor, envie novamente.', 'error');
                }

            } catch (error) {
                showToast('Ocorreu um erro ao enviar o arquivo.', 'error');
            }
        });
    }

    if (cancelBtn) cancelBtn.addEventListener('click', closeUploadModal);

    // --- LÓGICA DE ABAS (CORRETORA) ---

    const tabs = {
        'tab-docs': 'content-docs',
        'tab-chat': 'content-chat',
        'tab-alerts': 'content-alerts'
    };

    Object.keys(tabs).forEach(tabId => {
        const tab = document.getElementById(tabId);
        if (tab) {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                // Oculta todos os conteúdos
                Object.values(tabs).forEach(contentId => document.getElementById(contentId)?.classList.add('hidden'));
                // Desativa todas as abas
                Object.keys(tabs).forEach(id => document.getElementById(id)?.classList.remove('border-sicredi-green', 'text-sicredi-green'));

                // Mostra o conteúdo da aba clicada
                document.getElementById(tabs[tabId])?.classList.remove('hidden');
                // Ativa a aba clicada
                tab.classList.add('border-sicredi-green', 'text-sicredi-green');
            });
        }
    });

    // --- LÓGICA DE SIMULAÇÕES (ALERTAS, CHAT, ETC) ---

    // Botão de liberar para seguradora
    const releaseButton = document.getElementById('release-button');
    if (releaseButton) {
        releaseButton.addEventListener('click', () => {
            localStorage.setItem(`sinistro_${sinistroId}_released`, 'true');
            showToast('Pacote de documentos liberado para a seguradora!');
            releaseButton.textContent = "Liberado";
            releaseButton.disabled = true;
        });
    }

    // Botão de simular alerta
    const simulateAlertBtn = document.getElementById('simulate-alert-button');
    if (simulateAlertBtn) {
        simulateAlertBtn.addEventListener('click', () => {
            const history = document.getElementById('alert-history');
            const now = new Date();
            const timestamp = `${now.toLocaleDateString()} ${now.toLocaleTimeString()}`;
            const alertElement = `
                 <div class="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md">
                    <p><span class="font-bold">Lembrete Automático:</span> 3 dias sem envio de documentos.</p>
                    <span class="text-xs text-yellow-800">${timestamp}</span>
                </div>
            `;
            if (history.querySelector('p')) history.innerHTML = ''; // Remove a msg "nenhum alerta"
            history.innerHTML += alertElement;
            showToast('Alerta simulado com sucesso!');
        });
    }

    // --- INICIALIZAÇÃO DA PÁGINA ---

    // Roda a função de renderização apropriada para a página atual
    if (perfil === 'segurado') renderSeguradoView();
    if (perfil === 'corretora') renderCorretoraView();
    if (perfil === 'seguradora') renderSeguradoraView();
});
