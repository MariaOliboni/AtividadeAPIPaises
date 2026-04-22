async function buscarPais() {
    const nomePais = document.getElementById('pais').value;

    const url = `https://restcountries.com/v3.1/name/${nomePais}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        const pais = data[0];

        const resultado = `
            <h2>${pais.name.common}</h2>
            <img src="${pais.flags.png}" alt="Bandeira">
            <p><strong>Capital:</strong> ${pais.capital}</p>
            <p><strong>Região:</strong> ${pais.region}</p>
            <p><strong>População:</strong> ${pais.population}</p>
        `;

        document.getElementById('resultado').innerHTML = resultado;

    } catch (error) {
        document.getElementById('resultado').innerHTML = "País não encontrado!";
    }
}