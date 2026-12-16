//AGENTES
const API_AGENTS = "https://valorant-api.com/v1/agents?isPlayableCharacter=true";

// Busca os agentes na API e coloca todos os cards na página de uma vez
async function mostrarAgents() {
    const catalogo = document.getElementById('agentsCatalog');

    try {
        const resposta = await fetch(API_AGENTS);
        if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`);

        const { data: agents } = await resposta.json();

        const cardsHTML = agents.map(criarCardAgent).join('');
        catalogo.insertAdjacentHTML('beforeend', cardsHTML);
    } catch (error) {
        // Nunca deixe o catch vazio: sem isso você não descobre por que a página ficou em branco
        console.error('Erro ao carregar os agentes:', error);
        catalogo.innerHTML = '<p class="font-white">Could not load the agents. Please try again later.</p>';
    }
}

// Monta o HTML de UM card. Sem ids repetidos: tudo é feito com classes.
function criarCardAgent(agent) {
    const nome = agent.displayName;
    const funcao = agent.role ? agent.role.displayName : '';

    const skillsHTML = agent.abilities
        .filter(skill => skill.displayIcon) // ignora habilidades sem ícone (passivas)
        .map(skill => `
            <div class="skill">
                <img src="${skill.displayIcon}" alt="${skill.displayName} icon" loading="lazy">
                <span>${skill.displayName}</span>
            </div>
        `)
        .join('');

    return `
        <article class="agent-card agent-search card bg-black animate__animated animate__fadeIn" data-nome="${nome.toLowerCase()}">
            <div class="agent-header">
                <img src="${agent.displayIcon}" class="agent-img bg-gray-light rounded-4" alt="Icon of ${nome}" loading="lazy">
                <div class="agent-info">
                    <h3 class="agent-name card-title">Name: <span class="font-vermelho3">${nome}</span></h3>
                    <p class="agent-role font-gray-light">${funcao}</p>
                </div>
            </div>

            <p class="agent-desc card-text">${agent.description}</p>

            <div class="agent-skills">
                ${skillsHTML}
            </div>
        </article>
    `;
}

// Pesquisa: esconde os cards cujo nome não contém o termo digitado
function searchAgent() {
    const inputBusca = document.getElementById('busca');

    inputBusca.addEventListener('input', () => {
        const termo = inputBusca.value.trim().toLowerCase();

        document.querySelectorAll('.agent-search').forEach(card => {
            card.hidden = !card.dataset.nome.includes(termo);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    mostrarAgents();
    searchAgent();
});

//ARMAS
async function mostrarWeapons() {
    try {
        await fetch("https://valorant-api.com/v1/weapons")
            .then(
                response => response.json())
            .then(info => {
                const weapons = info
                if (weapons) {
                    weapons.data.forEach(data => {
                        const iconWeapon = data.displayIcon;
                        const nameWeapon = data.displayName;
                        const category = data.shopData.category;

                        weaponsCatalog.innerHTML += `
                            <div id="${nameWeapon}" class="animate__animated animate__fadeIn weapons-search bg-black card p-12 mt-12 col-3">
                                <div id="weaponsResponsive" class="d-flex flex-column">
                                    <figure class="figure">
                                        <img src=${iconWeapon} class="d-flex justify-content-start figure ${nameWeapon} alt="${nameWeapon} icon"  style="max-width: 300px;">
                                        <h2 class="font-vermelho3 fs-xls font-anton">${nameWeapon}</h2>
                                    </figure>
                                    <div class="">
                                        <div class="d-flex flex-row">
                                            <div class="text-center">
                                            <h4 class="font-white text-end font-anton">${category}</h4>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                        `
                    })
                }
            });
    } catch (error) {
     
    }
}

function searchWeapons() {
    const inputBusca = document.getElementById('busca');

    inputBusca.addEventListener('input', () => {
        const termo = inputBusca.value.toLowerCase();
        const weaponBusca = document.querySelectorAll('.weapons-search');

        weaponBusca.forEach(card => {
            const idWeapon = card.id.toLowerCase();
            if (idWeapon.includes(termo)) {
                card.style.removeProperty('display');
            } else {
                card.style.setProperty('display', 'none', 'important');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    mostrarWeapons();
    searchWeapons();
});

//MAPAS
async function mostrarMaps() {
    try {
        await fetch("https://valorant-api.com/v1/maps")
            .then(
                response => response.json()
            )
            .then(
                info => {
                    const maps = info
                    if (maps){
                        maps.data.forEach(data =>{
                            const nameMap = data.displayName;
                            const miniMap = data.displayIcon;
                            const bombsMap = data.tacticalDescription;
                            const imgMap = data.listViewIconTall;

                                if (bombsMap != null){
                                    
                                    mapCatalog.insertAdjacentHTML('beforeend', `
                                        <div id="${nameMap}" class="card-mapa card-hide bg-black card p-6 m-12">
                                            <div class="orgMapa d-flex flex-row justify-content-between">
                                                <div class="col-5">
                                                    <h2 class="font-anton font-vermelho3 text-start">${nameMap}</h2>
                                                    <div class="d-flex me-12">
                                                        <img class="img-mapa fade-right img-fluid rounded-4" src="${imgMap}" alt="${nameMap} icon">
                                                    </div>
                                                </div>
                                                <div class="col-5">
                                                    <h4 class="font-anton font-gray-light">${bombsMap}</h4>
                                                    <div class="img-fluid">
                                                        <img class="h-75 w-50" src="${miniMap}" alt="${nameMap} minimap icon">
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    `);
                                }
                            
                        })
                        
                    }
                }
            );

        activateAnimationScroll();
        searchMap();
        
    } catch (error) {
        
    }
    
}

//ANIMACAO 
function activateAnimationScroll(){
    const observer = new IntersectionObserver((entries) => 
        {entries.forEach(entry => {
            if (entry.isIntersecting) {
                const card = entry.target;

                card.classList.remove('card-hide');
                card.classList.add('animate__animated', 'animate__bounceInLeft');
                
                observer.unobserve(card);
                
            }
        });
    },{
        threshold: 0.15
    });

    const cards = document.querySelectorAll('.card-mapa');
    cards.forEach(card => observer.observe(card));

}

function searchMap() {
    const inputBusca = document.getElementById('busca');
    const cards = document.querySelectorAll('.card-mapa');

    inputBusca.addEventListener('input', () => {
        const termo = inputBusca.value.toLowerCase().trim();

        cards.forEach(card => {
            const idMapa = card.id.toLowerCase();

            if (idMapa.includes(termo)) {
                card.classList.remove('d-none', 'card-hide');
            } else {
                card.classList.add('d-none');
            }
        });
    });
}


document.addEventListener('DOMContentLoaded', mostrarMaps);