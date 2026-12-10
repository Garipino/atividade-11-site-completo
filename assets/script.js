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

                    itemCatalog.innerHTML += `
                    <div class="resultadobusca col-3">
                        <p>Nome: ${nome}</p>
                    </div>
                    `
                });
            }
        })
}

mostrarAgents()