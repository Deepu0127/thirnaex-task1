// Display current year in footer

document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio Website Loaded Successfully!");

    const footer = document.querySelector("footer");

    if (footer) {
        const year = new Date().getFullYear();

        footer.innerHTML = `
            <p>&copy; ${year} Deepika. All Rights Reserved.</p>
        `;
    }

});