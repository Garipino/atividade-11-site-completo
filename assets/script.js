async function mostrarAgents() {
   await fetch("https://valorant-api.com/v1/agents")
        .then(
            response => response.json())
        .then(info =>{
            agents = info
            console.log(agents);
            if (agents) {
                const itemCatalog = document.getElementById('agentsCatalog');
                agents.data.forEach(data => {
                    const nome = data.displayName;
                    const desc = data.description;
                    const img = data.displayIcon;
                    const caracimg = data.role.displayIcon;
                    const carac = data.role.displayName;
                    const caracdesc = data.role.description;
                    const skillname = data.abilities.displayName;
                    const skilldesc = data.abilities.description;
                    const skillimg = data.abilities.displayIcon;

                    itemCatalog.innerHTML += `
                    <div class="resultadobusca col-3">
                        <img src="${img}" alt="Icon of ${nome}">
                        <h3>Name: ${nome}</h3>
                        <p>Description: ${desc}</p>
                        <div class="abilidades col-3">

                        </div>
                    </div>
                    `
                });
            }
        })
}

async function mostrarWeapons() {
    await fetch("")
    
}