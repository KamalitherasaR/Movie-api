async function getMovie() {
    const name = document.getElementById("movie").value;

    if (!name) {
        alert("Enter movie name");
        return;
    }

    const API_KEY = "baf0071b";

    try {

        const url = `https://www.omdbapi.com/?s=${name}&apikey=${API_KEY}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            document.getElementById("result").innerHTML = "No movies found";
            return;
        }

        let output = "";

        data.Search.forEach(movie => {
            output += `
                <div>
                    <h3>${movie.Title}</h3>
                    <p>${movie.Year}</p>
                    <img src="${movie.Poster}" width="150">
                </div>
            `;
        });

        document.getElementById("result").innerHTML = output;

    } catch (error) {
        document.getElementById("result").innerHTML = "Error";
    }
}

