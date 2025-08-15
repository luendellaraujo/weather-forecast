// Chave de API para acessar o serviço de previsão do tempo
const key = "SUA_CHAVE_API_AQUI"
// ATENÇÃO: Para usar este código, você precisa:
// 1. Acessar https://openweathermap.org e criar uma conta
// 2. Gerar sua própria chave API no painel de controle
// 3. Substituir o texto "SUA_CHAVE_API_AQUI" abaixo pela chave que você gerou

// Função que exibe os dados na tela
function putDataOnScreen(data) {
    // Atualiza o título com o nome da cidade
    document.querySelector('.city').innerHTML = "Tempo em " + data.name

    // Exibe a temperatura arredondada (sem decimais)
    document.querySelector('.temperature').innerHTML = `${Math.floor(data.main.temp)}°C`

    // Mostra a descrição do clima (ex: "nublado")
    document.querySelector('.weather').innerHTML = data.weather[0].description

    // Exibe o percentual de umidade
    document.querySelector('.humidity').innerHTML = `Umidade: ${data.main.humidity}%`

    // Atualiza o ícone do clima conforme a previsão
    document.querySelector('.img-weather').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`
}

// Função assíncrona que busca os dados da cidade
async function searchCity(city) {
    // Faz a requisição à API e converte a resposta para JSON
    const data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${key}&lang=pt_br&units=metric`).then(response => response.json())
    // IMPORTANTE: A URL acima contém a variável 'key' que deve ser sua chave pessoal

    // Chama a função para exibir os dados na tela
    putDataOnScreen(data)
}

// Função chamada quando o botão é clicado
function clickButton() {
    // Obtém o valor digitado no campo de cidade
    const city = document.querySelector('.input-city').value

    // Chama a função de busca passando a cidade digitada
    searchCity(city)
}