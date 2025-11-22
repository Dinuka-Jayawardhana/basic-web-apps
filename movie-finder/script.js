function search() {
    console.log("Searching...");
    let movieName = document.getElementById("movie-name").value;

    let key = "15e9075";


    let url = `https://www.omdbapi.com/?apikey=${key}&t=${movieName}&plot=full`;
    console.log(url);

    let httpRequest = new XMLHttpRequest();
    //console.log(httpRequest);
    httpRequest.open("GET", url);
    httpRequest.responseType = "json";
    httpRequest.send();

    httpRequest.onload = function () {
        let movie = httpRequest.response;
        console.log(movie);

        if (movie.Response === "False") {
            Swal.fire({
                icon: 'error',
                title: 'Movie Not Found!',
                text: 'Please try another movie name.',
                background: '#222831',      
                color: '#eeeeee',            
                confirmButtonColor: '#00adb5', 
                iconColor: '#ff2e63'         
            });
            return;
        }


        
        document.getElementById("title").innerText = movie.Title;
        document.getElementById("year").innerText = "Year: " + movie.Year;
        document.getElementById("rated").innerText = "Rated: " + movie.Rated;
        document.getElementById("released").innerText = "Released: " + movie.Released;

        document.getElementById("poster").src = movie.Poster;

        document.getElementById("genre").innerText = "Genre: " + movie.Genre;
        document.getElementById("runtime").innerText = "Runtime: " + movie.Runtime;
        document.getElementById("language").innerText = "Language: " + movie.Language;
        document.getElementById("country").innerText = "Country: " + movie.Country;

        document.getElementById("plot").innerText = "Plot: " + movie.Plot;

        document.getElementById("actors").innerText = "Actors: " + movie.Actors;
        document.getElementById("director").innerText = "Director: " + movie.Director;
        document.getElementById("writer").innerText = "Writer: " + movie.Writer;

        document.getElementById("awards").innerText = "Awards: " + movie.Awards;
        document.getElementById("boxoffice").innerText = "Box Office: " + movie.BoxOffice;

        document.getElementById("imdbRating").innerText = "IMDB Rating: " + movie.imdbRating;
        document.getElementById("imdbVotes").innerText = "IMDB Votes: " + movie.imdbVotes;

        document.getElementById("type").innerText = "Type: " + movie.Type;

        document.getElementById("movie-details").style.display = "block";


    };
}
