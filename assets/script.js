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

                        
                        itemCatalog.innerHTML += `
                            <div class="configAgent d-flex col-4 card bg-black mt-12" style="max-width: 800px;">
                                <div class="row">
                                    <div id="" class="col-4">
                                        <img src="${img}" alt="Icon of ${nome}" class="bg-gray-light img-fluid rounded-4">
                                        <div class="m-3 d-flex jusify-content-center">
                                            <div id="${nome}" class="d-flex flex-row mt-10 p-5 gap-3 mb-5"></div>
                                        </div>
                                    </div> 
                                    <div class="col-4 seila card-body">
                                        <h3 class="card-title">Name: <span class="font-vermelho3">${nome}</span></h3>
                                        <h3 class="card-text font-gray-light"> ${carac}</h3>
                                        <p class="card-text">${desc}</p>  
                                    </div>
                                </div>
                            </div>
                        `
                        const itemHabilidades = document.getElementById(`${nome}`);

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
                                                <img src="${skillimg}" style="max-width: 78px;">
                                            </div> 
                                        </div>
                                    </div>
                                `
                            }       
                        });
                    });
                }
            })
    } catch (error) {
     
    }
}

document.addEventListener('DOMContentLoaded', mostrarAgents);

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
                            <div id="${nameWeapon}" class="bg-black card p-12 mt-12 col-3">
                                <div class="d-flex flex-column">
                                    <figure class="figure">
                                        <img src=${iconWeapon} class="d-flex justify-content-start figure ${nameWeapon}"  style="max-width: 300px;">
                                        <h2 class="font-vermelho2 fs-xls font-anton">${nameWeapon}</h2>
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
            })
    } catch (error) {
     
    }
}


document.addEventListener('DOMContentLoaded', mostrarWeapons);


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
                                    
                                    mapCatalog.innerHTML += `
                                    <div id="${nameMap}" class="bg-black card p-6 mt-6 mb-6"> 
                                        <div class="col-6">
                                            <div class="row">
                                                <p class="card-text text-start font-white font-anton"> ${bombsMap} </p>
                                                <img src=${miniMap} alt="Icon of ${nameMap}" class="img-fluid col-8"> 
                                            </div>
                                            <div class="col-6 position-relative">
                                                <h2 class="font-white font-anton"> ${nameMap}</h2>
                                                <img src=${imgMap} alt="Image of ${nameMap}" class="imageMapa img-fluid"
                                            </div>
                                            
                                        </div>
                                    `
                                }
                            
                        })
                    }
                }
            )
        
    } catch (error) {
        
    }
    
}

document.addEventListener('DOMContentLoaded', mostrarMaps);