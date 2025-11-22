let customerList = [];

function loadCustomersToList() {
    customerList = []; // Reset the list

    const storedCustomers = localStorage.getItem("customersArray");
    
    if (storedCustomers) {
        customerList = JSON.parse(storedCustomers);
    }

    console.log("Customer list loaded from localStorage:", customerList);
    loadTable();
    getCustomerCountPerDay();
    console.log(getCustomerCountPerDay());
    
}

loadCustomersToList();


function loadTable() {
    let tableCustomer = document.getElementById("customerTable");

    let body = `
        <tr>
            <th class="tblTopic">Customer ID</th>
            <th class="tblTopic">Customer Name</th>
            <th class="tblTopic">Order ID</th>
            <th class="tblTopic">Order Date</th>
            <th class="tblTopic">Order Time</th>
            <th class="tblTopic">Action</th>
        </tr>
    `;

    customerList.forEach(customer => {
        let orderID = Object.keys(customer.order)[0];

        body += `
            <tr>
                <td>${customer.customerID}</td>
                <td>${customer.name}</td>
                <td>${orderID}</td>
                <td>${customer.date}</td>
                <td>${customer.time}</td>
                <td style="white-space: nowrap;">
                    <button onclick="editCustomer('${customer.customerID}')" class="btnUpdate"><i class="fas fa-edit"></i></button>
                    <button onclick="deleteCustomer('${customer.customerID}')" class="btnDelete"><i class="fas fa-trash-alt"></i></button>
                </td>
            </tr>
        `;
    });

    tableCustomer.innerHTML = body;
}




function editCustomer(customerID) {
    const customer = customerList.find(c => c.customerID === customerID);

    if (!customer) {
        Swal.fire('Error', 'Customer not found!', 'error');
        return;
    }

    Swal.fire({
        title: `Edit Customer ${customerID}`,
        html:
            `<input id="swal-input0" class="swal2-input" placeholder="Customer ID" value="${customer.customerID}">` +
            `<input id="swal-input1" class="swal2-input" placeholder="Customer Name" value="${customer.name}">`,
        focusConfirm: false,
        showCancelButton: true,
        preConfirm: () => {
            const newID = document.getElementById('swal-input0').value.trim();
            const newName = document.getElementById('swal-input1').value.trim();

            if (!newID || !newName) {
                Swal.showValidationMessage('Both Customer ID and Name are required');
                return false;
            }

            
            if (newID !== customerID && customerList.some(c => c.customerID === newID)) {
                Swal.showValidationMessage(`Customer ID "${newID}" already exists!`);
                return false;
            }

            return { newID, newName };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const { newID, newName } = result.value;

            
            customer.customerID = newID;
            customer.name = newName;

            // Save to localStorage
            localStorage.setItem("customersArray", JSON.stringify(customerList));

            loadTable();

            Swal.fire('Updated!', `Customer ${newID} has been updated.`, 'success');
        }
    });

    loadTable();
}


function deleteCustomer(customerID) {
    const index = customerList.findIndex(c => c.customerID === customerID);

    if (index === -1) {
        Swal.fire('Error', 'Customer not found!', 'error');
        return;
    }

    Swal.fire({
        title: 'Are you sure?',
        text: `Do you want to delete customer ${customerID}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
        if (result.isConfirmed) {
            customerList.splice(index, 1); // Remove from array

            // Update localStorage
            localStorage.setItem("customersArray", JSON.stringify(customerList));

            loadTable();

            Swal.fire('Deleted!', `Customer ${customerID} has been deleted.`, 'success');
        }
    });

    loadTable();
}

function searchTable() {
    const input = document.getElementById("search-bar-text").value.toLowerCase().trim();
    const table = document.getElementById("customerTable");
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

    for (let i = 1; i < rows.length; i++) { // skip header
        const orderID = rows[i].cells[0].textContent.toLowerCase();
        const customerID = rows[i].cells[1].textContent.toLowerCase();

        if (orderID.includes(input) || customerID.includes(input)) {
            rows[i].style.backgroundColor = "#ffff99"; // yellow highlight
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

function getCustomerCountPerDay() {
    const dateMap = {};

    customerList.forEach(customer => {
        const date = customer.date;

        if (dateMap[date]) {
            dateMap[date]++;
        } else {
            dateMap[date] = 1;
        }
    });

    return dateMap;
}

function showCustomerSummaryReport() {
    const summary = getCustomerCountPerDay();

    if (Object.keys(summary).length === 0) {
        Swal.fire("No data", "There are no customer records to summarize.", "info");
        return;
    }

    let reportHTML = `<table border="1" style="border-collapse: collapse; width: 100%;">
        <thead>
            <tr style="background-color: #f2f2f2;">
                <th style="border: 1px solid black; padding: 8px;">Date</th>
                <th style="border: 1px solid black; padding: 8px;">Customer Count</th>
            </tr>
        </thead>
        <tbody>
    `;

    for (const date in summary) {
        reportHTML += `
            <tr>
                <td style="border: 1px solid black; padding: 8px;">${date}</td>
                <td style="border: 1px solid black; padding: 8px;">${summary[date]}</td>
            </tr>
        `;
    }

    reportHTML += `</tbody></table>`;

    Swal.fire({
        title: "Daily Customer Report",
        html: reportHTML,
        width: 600,
        confirmButtonText: "Close"
    });
}
