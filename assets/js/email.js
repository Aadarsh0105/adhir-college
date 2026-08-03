emailjs.init({
    publicKey: "S8X-pNFkneLHhA3rQ"
});

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const submitBtn = document.getElementById("submitBtn");

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";

        const data = {
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            course: document.getElementById("course").value,
            message: document.getElementById("message").value
        };

        try {

            await emailjs.send(
                "service_gubvh9d",
                "template_m7sq2oz",
                data
            );

            alert("Thank you! Your enquiry has been submitted.");

            enquiryForm.reset();

        } catch (err) {

            console.error(err);

            alert("Unable to send enquiry.");

        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = "Submit Enquiry";

    });

}