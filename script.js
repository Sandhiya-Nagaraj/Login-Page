

        var btn = document.getElementById("btn")

        btn.addEventListener("click", function (event) {


            var name = document.getElementById("Name").value.trim()
            var email = document.getElementById("Email").value.trim()
            var password = document.getElementById("password").value.trim()

            var nameError = document.getElementById("nameError")
            var emailError = document.getElementById("emailError")
            var passwordError = document.getElementById("passwordError")

            nameError.textContent = ""
            emailError.textContent = ""
            passwordError.textContent = ""

            var valid = true
            var alertName = name.textContent

            if (!name) {
                nameError.textContent = "* Fill the Name Field"
                valid = false
            }

            if (!email) {
                emailError.textContent = "* Fill the Email Field"
                valid = false
            }
            else if (!email.includes("@") || !email.includes(".com")) {
                emailError.textContent = "* Enter a valid email"
                valid = false
            }

            if (!password) {
                passwordError.textContent = "* Enter the Password"
                valid = false
            }
            else if (password.length < 6) {
                passwordError.textContent = "Password must be at least 6 characters"
                valid = false
            }

            if (valid) {
                alert("Login successful! Welcome to Nova 🎉")
            }
        })




