
const docData = {
    "número da apólice": "Para consultar o número da apólice, acesse portalhml.splitrisk.com.br, faça login, vá em Portal Backoffice > Apólice e busque por placa, CPF ou nome.",
    "onde encontrar o número da apólice": "O número da apólice pode ser encontrado na parte superior à esquerda da apólice.",
    "abrir sinistro": "Para abrir um sinistro, acesse o Pipefy e preencha os campos necessários.",
    "acompanhar sinistro": "O acompanhamento envolve definir se a Kavak intermediará a comunicação ou se o contato será direto, verificar e-mails de retorno e notificar a seguradora.",
    "coberturas da apólice": "Acesse o portal da Split, menu xxx > xxxx > xxxx > xxxx > xxx.",
    "atualizar dados": "Para endossos (veículo ou endereço), siga o fluxo de validação definido: veículos 0km são validados por modelo/ano/cor/chassi; demais casos via WhatsApp com Cesar, Carol ou Davi.",
    "emergências": "Em caso de acidente ou pane, utilize os canais de assistência 24h previstos na sua apólice."
};

function askQuestion() {
    const input = document.getElementById('userInput').value.toLowerCase();
    const chat = document.getElementById('chat');
    let answer = "Desculpe, não encontrei a resposta no documento. Por favor, entre em contato com a Danielle.";

    for (let key in docData) {
        if (input.includes(key)) {
            answer = docData[key];
            break;
        }
    }

    chat.innerHTML += `<p><b>Você:</b> ${input}</p>`;
    chat.innerHTML += `<p><b>Assistente:</b> ${answer}</p>`;
    document.getElementById('userInput').value = '';
}
