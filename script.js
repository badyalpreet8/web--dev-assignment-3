
document.getElementById("myForm").addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("result").innerText =
        "Your message has been submitted!";

    this.reset();

});
