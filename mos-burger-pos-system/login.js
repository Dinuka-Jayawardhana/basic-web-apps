function loginBtn() {
    const userName = document.getElementById("Uname").value.trim();
    const password = parseInt(document.getElementById("pw").value.trim());

    if (userName === "Dinuka" && password === 119) {
        Swal.fire({
            icon: 'success',
            title: 'Welcome to MOS Burgers',
            text: 'Login successful. Redirecting...',
            timer: 1000,
            timerProgressBar: true,
            showConfirmButton: false,
            background: '#e6ffed',
            color: '#2e7d32',
            willClose: () => {
                window.location.href = "store.html";
            }
        });
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Login failed',
            text: 'Invalid username or password',
            confirmButtonColor: '#d33'
        });
    }
}

function pwVisibility() {
    const pwField = document.getElementById("pw");
    pwField.type = pwField.type === "password" ? "text" : "password";
}
