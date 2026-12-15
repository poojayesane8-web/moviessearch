let searchBtn=document.getElementById("searchBtn");
searchBtn.addEventListener("click",async()=>{
    let output=document.getElementById("output");
    let moviename=document.getElementById("moviename");
    console.log(moviename.value);

    let res = await fetch(`https://www.omdbapi.com/?t=${moviename.value}&apikey=3461a841`)
    console.log(res);
    let movie=await res.json();

    output.innerHTML=`<h1>${movie.Title}</h1>
    <img src=${movie.Poster} width='20%'>
    <p>Director:${movie.Director}</p>
    <p>Writer:${movie.Writer}</p>
    <p>Actors:${movie.Actors}</p>
    <p>Language:${movie.Language}</p>
    <p>Released Date:${movie.Released}
    
    `
})