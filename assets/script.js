//AGENTES
async function mostrarAgents() {
    try {
        await fetch("https://valorant-api.com/v1/agents?isPlayableCharacter=true")
            .then(
                response => response.json())
            .then(info => {
                const agents = info

                if (agents) {
                    const itemCatalog = document.getElementById('agentsCatalog');
                    agents.data.forEach(data => {
                        const nome = data.displayName;
                        const desc = data.description;
                        const img = data.displayIcon;
                        const carac = data.role.displayName;

                        
                        itemCatalog.insertAdjacentHTML('beforeend', `
                            <div id="${nome}" class="agent-search animate__animated animate__fadeIn configAgent d-flex col-4 card bg-black mt-12" style="max-width: 800px;">
                                <div class="row w-100">
                                    <div id="" class="col-4">
                                        <img src="${img}" class="bg-gray-light img-fluid rounded-4" alt="Icon of ${nome}">
                                        <div class="m-3 d-flex jusify-content-center">
                                            <div id="skills-${nome}" class="d-flex flex-row mt-10 p-5 gap-3 mb-5 font-white font-anton"></div>
                                        </div>
                                    </div> 
                                    <div class="col-4 seila card-body">
                                        <h3 class="card-title font-white font-anton">Name: <span class="font-vermelho3">${nome}</span></h3>
                                        <h3 class="card-text font-gray-light"> ${carac}</h3>
                                        <p class="card-text font-white">${desc}</p>  
                                    </div>
                                </div>
                            </div>
                        `);
                        const itemHabilidades = document.getElementById(`skills-${nome}`);

                        data.abilities.forEach(dadosHabilidade =>{
                            const skillname = dadosHabilidade.displayName;
                            const skillimg = dadosHabilidade.displayIcon;
                            if(skillimg != null){
                                itemHabilidades.innerHTML += `
                                    <div class="d-flex flex-row mt-12">
                                        <div class="d-flex flex-column">
                                            <div class="text-center">
                                                <h5 class="fs-sm">${skillname}</h5>
                                            </div>
                                            <div class="p-3 m-3">
                                                <img src="${skillimg}" style="max-width: 78px;" alt="${skillname} icon">
                                            </div> 
                                        </div>
                                    </div>
                                `
                            }       
                        });
                    });
                }
            });
    } catch (error) {
     
    }
}

function searchAgent() {
    const inputBusca = document.getElementById('busca');

    inputBusca.addEventListener('input', () => {
        const termo = inputBusca.value.toLowerCase();
        const agentBusca = document.querySelectorAll('.agent-search');

        agentBusca.forEach(card => {
            const idAgent = card.id.toLowerCase();
            if (idAgent.includes(termo)) {
                card.style.removeProperty('display');
            } else {
                card.style.setProperty('display', 'none', 'important');
            }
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
                            <div id="${nameWeapon}" class="animate__animated animate__fadeIn weaponResponsive weapons-search bg-black card p-12 mt-12 col-3">
                                <div id="weaponResponsiveDirection" class="d-flex flex-column">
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
                                            <div class="mapResponsive d-flex flex-row">
                                                <div id="mapsResponsiveIntern" class="col-5">
                                                    <h2 id="textMaps" class="font-anton font-vermelho3 text-start">${nameMap}</h2>
                                                    <div class="d-flex me-12">
                                                        <img id="mapsResponsive" class="fade-right img-fluid rounded-4" src="${imgMap}" alt="${nameMap} icon">
                                                    </div>
                                                </div>
                                                <div id="mapsResponsiveIntern" class="col-5">
                                                    <h4 id="textMaps" class="font-anton font-gray-light">${bombsMap}</h4>
                                                    <div class="img-fluid">
                                                        <img id="mapsResponsive" class="h-75 w-50" src="${miniMap}" alt="${nameMap} minimap icon">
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