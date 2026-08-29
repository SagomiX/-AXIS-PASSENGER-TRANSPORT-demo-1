// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// RESERVATION FORM

const reservationForm =
    document.getElementById("reservationForm");


reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // FORM VALUES

    const name =
        document.getElementById("name").value;

    const phone =
        document.getElementById("phone").value;

    const email =
        document.getElementById("email").value;

    const passengers =
        document.getElementById("passengers").value;

    const pickup =
        document.getElementById("pickup").value;

    const destination =
        document.getElementById("destination").value;

    const date =
        document.getElementById("date").value;

    const service =
        document.getElementById("service").value;

    const message =
        document.getElementById("message").value;


    // WHATSAPP MESSAGE

    const whatsappMessage =

`Hello Axis Passengers Transport,

I would like to request transportation.

Name: ${name}

Phone: ${phone}

Email: ${email}

Service Required: ${service}

Number of Passengers: ${passengers}

Pickup Location: ${pickup}

Destination: ${destination}

Travel Date: ${date}

Additional Requirements:
${message}

Please provide me with more information and availability.

Thank you.`;


    // WHATSAPP NUMBER

    const whatsappNumber = "918580999516";


    // CREATE WHATSAPP LINK

    const whatsappURL =

        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


    // OPEN WHATSAPP

    window.open(
        whatsappURL,
        "_blank"
    );

});