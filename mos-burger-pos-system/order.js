let customerList = [];

function loadCustomersToList() {
    customerList = []; // Reset the list

    const storedCustomers = localStorage.getItem("customersArray");
    
    if (storedCustomers) {
        customerList = JSON.parse(storedCustomers);
    }

    console.log("Customer list loaded from localStorage:", customerList);
}

loadCustomersToList();


function loadTable() {
    let tableCustomer = document.getElementById("orderTable");

    let body = `
        <tr>
            <th class="tblTopic">Order ID</th>
            <th class="tblTopic">Customer ID</th>
            <th class="tblTopic">Order Date</th>
            <th class="tblTopic">Order Time</th>
            <th class="tblTopic">Order Description</th>
        </tr>
    `;

    customerList.forEach(customer => {
        let orderID = Object.keys(customer.order)[0];
        let orderObj = customer.order[orderID].order;

        let totalAmount = 0;

        let orderDescription = Object.entries(orderObj).map(([itemName, details]) => {
            let price = details.price;
            let quantity = details.quantity;
            let discount = details.discount || 0;
            let subTotal = price * quantity;
            let itemTotal = subTotal - discount;

            totalAmount += itemTotal;

            return `${itemName} - Rs.${price} x ${quantity} = Rs.${subTotal} | Discount - Rs.${discount} | Total = Rs.${itemTotal}`;
        }).join("<br>");

        orderDescription += `<br><strong>Total Amount = Rs.${totalAmount}</strong>`;

        body += `
            <tr>
                <td>${orderID}</td>
                <td>${customer.customerID}</td>
                <td>${customer.date}</td>
                <td>${customer.time}</td>
                <td>${orderDescription}</td>
                
            </tr>
        `;
    });

    tableCustomer.innerHTML = body;
}

loadTable();

function searchTable() {
    const input = document.getElementById("search-bar-text").value.toLowerCase().trim();
    const table = document.getElementById("orderTable");
    const rows = table.getElementsByTagName("tr");

    // Clear previous highlights
    for (let i = 1; i < rows.length; i++) {
        rows[i].style.backgroundColor = "";
        rows[i].style.display = "";
    }

    if (input === "") {
        Swal.fire({
            title: 'No Matches',
            html: '<p style="color: red;">Enter <strong>Order ID</strong> or <strong>Customer ID</strong> to search.</p>',
            icon: 'warning',
            confirmButtonText: 'Close'
        });
        return;
    }

    let totalMatches = 0;
    let matchDetails = [];

    for (let i = 1; i < rows.length; i++) { 
        const orderID = rows[i].cells[0].textContent.toLowerCase();
        const customerID = rows[i].cells[1].textContent.toLowerCase();

        if (orderID.includes(input) || customerID.includes(input)) {
            rows[i].style.backgroundColor = "#ffff99"; 
            totalMatches++;
            matchDetails.push(`${totalMatches}) Order ID: ${orderID}, Customer ID: ${customerID}`);
        } 
    }

    if (totalMatches > 0) {
        Swal.fire({
            title: `Found ${totalMatches} matching order(s)`,
            html: `<pre style="text-align:left;">${matchDetails.join('\n')}</pre>`,
            icon: 'info',
            confirmButtonText: 'Close'
        });
    } else {
        Swal.fire({
            title: 'No Matches',
            text: 'No orders matched your search.',
            icon: 'warning',
            confirmButtonText: 'Close'
        });
    }
}


