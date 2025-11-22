let customerList=[];

let ID = 1;

function sendData(){
    
    let Title = document.getElementById("setTitle").value.trim();
    let Name = document.getElementById("sendName").value.trim();
    let Address = document.getElementById("sendAddress").value.trim();
    let Salery = document.getElementById("sendSalery").value.trim();
    let Password = document.getElementById("sendPassword").value.trim();
    let confirmPassword = document.getElementById("sendconfirmPassword ").value.trim();
    
    if(Title==""|| Name==""|| Address==""|| Salery=="" || Password=="" || confirmPassword==""){
        Swal.fire({
            icon: 'warning',
            title: 'Worning...',
            text: 'Please input data for each field !',
            confirmButtonColor: '#d33',
            confirmButtonText: 'OK'
          }); return;
    }

    else if(Password==confirmPassword){
        Swal.fire({
            icon: 'success',
            title: 'Good job...',
            text: 'Your entered data are successfully added !',
            confirmButtonColor: '#d33',
            confirmButtonText: 'OK'
          });

         

          customerList.push({
            id:ID,
            name:Title+"."+Name,
            address:Address,
            salery:Salery,
            password:Password,
            confirmpassword:confirmPassword
            
    
        });

        
        
    }else{
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter the correct password!',
            confirmButtonColor: '#d33',
            confirmButtonText: 'Try Again'
          });
          
    }

    ID=ID+1;
    loadTable();
    clearForm();

}

function loadTable(){
    
    let tableCustomer=document.getElementById("tblCustomer");
    
    let body =`
    <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Salery</th>
            <th>Password</th>
            <th>Confirm Password</th>

        </tr>
    `
    
    customerList.forEach(customer=>{
        body+=`<tr>
                <td>${customer.id}</td>
                <td>${customer.name}</td>
                <td>${customer.address}</td>
                <td>${customer.salery}</td>
                <td>${customer.password}</td>
                <td>${customer.confirmpassword}</td>
            </tr>`
    });
    
    tableCustomer.innerHTML=body;
}

function clearForm() {
    document.getElementById("setTitle").value = "";
    document.getElementById("sendName").value = "";
    document.getElementById("sendAddress").value = "";
    document.getElementById("sendSalery").value = "";
    document.getElementById("sendPassword").value = "";
    document.getElementById("sendconfirmPassword ").value = "";
}


function readJson(){
    fetch("/json/customer.json")
    .then(res=>res.json())
    .then(data=>{
        customerList=data;
        loadTable();
    })
}

readJson();