const burguer = document.querySelector('.material-icons')
const menuClima = document.querySelector(".lateral-Clima");


burguer.addEventListener('click', function() {
    console.log('Burger icon clicked');
    var nav = document.querySelector('nav');
    if (nav.style.display === 'block') {
        nav.style.display = 'none';
    } else {
        nav.style.display = 'block';
    }
})

//X

async function XIS(){
    const keyn8n = "http://localhost:5678/webhook/28de10cf-9fe1-4519-b917-8708c25a7f09"

    const menu = document.getElementsByClassName('lateral-X')
    const listElement = document.getElementById('tweets-list');
    console.log("chamando X")

        try {
                console.log("entrando no TRY")
                const response = await fetch(keyn8n);
                const responseData = await response.json();

                console.log("response:", response)
                console.log("responseData:", responseData)
                // Navegamos pela estrutura do JSON para chegar na lista de tweets
                const tweets = responseData.data;
                console.log("tweets:", tweets)
                // Limpa a mensagem "Carregando..."
                listElement.innerHTML = ''; 

                // Cria um item de lista para cada tweet
                tweets.slice(0, 5).forEach(tweet => {
                    const listItem = document.createElement('li');
                    console.log("entrou no forEach.tweets")
                    // Cria um link clicável para o tweet original
                    const link = document.createElement('a');
                    link.href = `https://twitter.com/anyuser/status/${tweet.id}`;
                    link.textContent = tweet.text; // O texto do tweet
                    link.target = '_blank'; // Para abrir em uma nova aba

                    listItem.appendChild(link);
                    listElement.appendChild(listItem);
                });

            } catch (error) {
                listElement.innerHTML = '<li>Não foi possível carregar os tweets. Verifique o console para mais detalhes.</li>';
                console.error('Erro ao buscar ou processar os tweets:', error);
            }

}


//clima






function iniciarProcessoDoClima() {
    
    if (navigator.geolocation) {
        console.log("Pedindo a localização ao navegador...");
       
        navigator.geolocation.getCurrentPosition(usarAsCoordenadas);
    } else {
        console.log("Geolocalização não é suportada por este navegador.");
        menuClima.textContent = "Geolocalização não é suportada por este navegador."
    }
}


async function usarAsCoordenadas(posicao) {
    
    
    const latitude = posicao.coords.latitude;
    const longitude = posicao.coords.longitude;
    
    console.log(`Coordenadas: ${latitude}, ${longitude}`);
    
    // A partir daqui, você pode continuar com a sua lógica de fetch para o n8n
    const keyn8nclima = "http://localhost:5678/webhook/e615d1e0-0f75-42d0-9067-86e5e52137d2";
    const n8nUrlComCoordenadas = `${keyn8nclima}?lat=${latitude}&lon=${longitude}`;
    
    
    
    try {
            const response = await fetch(n8nUrlComCoordenadas)

            if(!response.ok){
                console.log("algo errado com o resonse", response)
            }

           

            //respostas N8N
            const responseData = await response.json()
            const responseList = responseData.list;

            //convertendo a hora para o do usuario 
            const responseListLocalTime = responseList.map(previsao => {

                //Pega o timestamp de cada item (em segundos)
                const timestampUTC = previsao.dt;
                //converte para MS
                const dataObjeto = new Date(timestampUTC * 1000);

                const dataHoraLocalString = dataObjeto.toLocaleString();

            return {
                ...previsao, // Copia todas as propriedades originais (temp, weather, wind, etc.)
                dataLocal: dataHoraLocalString // Adiciona a nova propriedade com a data convertida
            };})
            
            console.log(responseListLocalTime)

            //variaveis de hj total 8 por dia
            
            const tempoHojeAgora = responseListLocalTime[0]

            console.log(tempoHojeAgora)

            //começar a exibir na tela o tempo de hj

            const hoje = new Date();
            const containerClima = document.querySelector('.lateral-Clima');

            if (!containerClima) {
                console.error("Erro Crítico: O container com a classe 'lateral-Clima' não foi encontrado na página.");
                return; // Para a execução da função para evitar mais erros
            }

            const previsoesDeHoje = responseList.filter(previsao => {
                const dataDaPrevisao = new Date(previsao.dt * 1000);
                return dataDaPrevisao.toDateString() === hoje.toDateString();
            })

            if (previsoesDeHoje.length === 0) {
                containerClima.innerHTML += '<p>Não há mais previsões para hoje.</p>';
                return
            }

             previsoesDeHoje.forEach(previsao => {
                const dataObjeto = new Date(previsao.dt * 1000);
                const hora = dataObjeto.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

                //temperatura
                const temperatura = Math.round(previsao.main.temp);
                const descricao = previsao.weather[0].description;
                const temperaturaMax = Math.round(previsao.main.temp_max);
                const temperaturaMin = Math.round(previsao.main.temp_min);
                //chuva
                const chanceDeChuva = previsao.pop * 100;
                const humidade = previsao.main.humidity;
                //vento
                const velocidadeVentoMedia = (previsao.wind.speed * 3.6).toFixed(1);
                const velocidadeVentoMax = (previsao.wind.gust * 3.6).toFixed(1);
                
                //visibility
                    


                //icone
                const iconeUrl = `https://openweathermap.org/img/wn/${previsao.weather[0].icon}.png`;


                console.log(descricao)
                
                const divPrevisao = document.createElement('div');
                divPrevisao.className = 'bloco-previsao';

                divPrevisao.innerHTML = `
                    <p class="HR">Hora:${hora}</p>
                    <img src="${iconeUrl}" alt="${descricao}">
                    <p>clima:${descricao}</p>
                    <p>Temp:${temperatura}°C</p>
                    <p>TempMax:${temperaturaMax}°C</p>
                    <p>TempMin:${temperaturaMin}°C</p>
                    <p>Chance de Chuva${chanceDeChuva}%</p>
                    <p>Humidade:${humidade}%</p>
                    <p>Vento Medio:${velocidadeVentoMedia}KM</p>
                    <p>Vento Maximo:${velocidadeVentoMax}KM</p>
                `;
                
                // Adiciona o div recém-criado ao seu <article class="lateral-Clima">
                containerClima.appendChild(divPrevisao);
            });


            
            
    }
    catch (error) {
        console.log("erro ao enviar ao n8n:", error)
    }
}

 