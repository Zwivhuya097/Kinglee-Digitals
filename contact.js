
document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const service = document.getElementById("service").value;
    const budget = document.getElementById("budget").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Project Enquiry - KINGLEE");

    const body = encodeURIComponent(
`Hello KINGLEE,

I would like to enquire about a project.

Name: ${name}
Email: ${email}
Service: ${service}
Budget: ${budget}

Project Details:
${message}

Regards,
${name}`
    );

    window.location.href =
        `mailto:raygodzwi@gmail.com?subject=${subject}&body=${body}`;

});
