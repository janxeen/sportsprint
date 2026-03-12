// ===== SHOW / HIDE COMPANY INFO =====
const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("formSuccess");

function toggleInfo() {

    var info = document.getElementById("companyInfo");

    if (info.style.display === "none") {
        info.style.display = "block";
    } else {
        info.style.display = "none";
    }

}



// ===== ORDER FORM VALIDATION =====

document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("orderForm");

    if (form) {

        form.addEventListener("submit", function (event) {

            var name = document.querySelector('input[name="name"]').value;
            var contact = document.querySelector('input[name="contact"]').value;

            if (name === "" || contact === "") {

                alert("Please fill in all required fields.");
                event.preventDefault();

            } else {

                alert("Thank you! Your jersey order has been submitted.");

            }

        });

    }

});

