console.log("data");

let countryArrayList = [];
let index = 0;

function loadCountries(){
    
    let countryList=document.getElementById("countryList");
    let body = "";
    fetch("https://restcountries.com/v3.1/all")
    .then(res=>res.json())
    .then(dataList=>{
        countryArrayList=dataList;
        dataList.forEach(element => {
            body+=`<div class="card" style="width: 18rem;" id="${index}">
                        <img src="${element.flags.png}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${element.name.official}</h5>
                            <button type="button" class="btn btn-warning" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="loadModelData(${index})">View More</button>
                        </div>
                    </div>`
                    index++;
        });
        countryList.innerHTML = body;
       
    })
}

function loadModelData(index){
    console.log(countryArrayList[index]);
    data=countryArrayList[index];
    setData(data);

}

function Search(){
    let SearchText = document.getElementById("txtSearch").value;
    console.log(SearchText);
 
    fetch(`https://restcountries.com/v3.1/name/${SearchText}`)
    .then(res => res.json())
    .then(data => {
         console.log(data);
         console.log(data[0]);
         setData(data[0]); // this updates the modal with all details
         const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
         modal.show();
    })
 }
 

function setData(data){
    let body = "";
    let modelBody=document.getElementById("model-body");
    body += `<div class="card" style="width: 18rem;">
                <img src="${data.flags.png}" class="card-img-top" alt="${data.flags.alt}">
                <div class="card-body">
                    <h5 class="card-title">${data.name.official}</h5>
                    <p class="card-text">
                        <strong>Capital:</strong> ${data.capital[0]}<br>
                        <strong>Region:</strong> ${data.region}<br>
                        <strong>Population:</strong> ${data.population.toLocaleString()}<br>
                        <strong>Currency:</strong> ${Object.values(data.currencies)[0].name} (${Object.values(data.currencies)[0].symbol})<br>
                        <strong>Languages:</strong> ${Object.values(data.languages).join(", ")}<br>
                        <strong>Time Zone:</strong> ${data.timezones[0]}<br>
                        <strong>Calling Code:</strong> ${data.idd.root}${data.idd.suffixes[0]}<br>
                    </p>
                    <a href="${data.maps.googleMaps}" target="_blank" class="btn btn-primary">View on Map</a>
                </div>
            </div>`;

    modelBody.innerHTML = body;

}

loadCountries();