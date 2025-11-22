
function loadItems(){
    let itemList=document.getElementById("itemList");
    let body = ""
    fetch("json/item.json")
    .then(res=>res.json())
    .then(dataList=>{
        dataList.forEach(element => {
            body+=`<div class="card" style="width: 18rem;">
                        <img src="${element.img}" class="card-img-top" alt="...">
                        <div class="card-body">
                            <h5 class="card-title">${element.title}</h5>
                            <h5 class="card-title">${element.price}</h5>
                            <p class="card-text">${element.description}</p>
                            <div class="btn btn-primary">Buy Now</div>
                        </div>
                    </div>`
        });
        itemList.innerHTML = body;
       
    })
}

loadItems();