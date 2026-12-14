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
                            <div class="configAgent resultadobusca col-8 card card-row" style="max-width: 540px;">
                                <div class="row">
                                    <div class="col-6">
                                        <img src="${img}" alt="Icon of ${nome}" class="img-fluid">
                                    </div> 
                                    <div class="col-4 seila card-body">
                                        <h3 class="card-title">Name: ${nome}</h3>
                                        <p class="card-text">${desc}</p>
                                        <h3 class="card-text"> ${carac}</h3>  
                                        <div id="${nome}" class="row">

                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                        const itemHabilidades = document.getElementById(`${nome}`);

                        data.abilities.forEach(dadosHabilidade =>{
                            console.log(dadosHabilidade);
                            const skillname = dadosHabilidade.displayName;
                            const skillimg = dadosHabilidade.displayIcon;
                            if(skillimg != null){
                                itemHabilidades.innerHTML += `
                                    <div class="parte col-1">
                                        <h5 class="text-center">${skillname}</h5>
                                        <div class="">
                                        <img src="${skillimg}" class="fotos"> 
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