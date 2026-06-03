document.addEventListener("DOMContentLoaded", function () {
    let but = document.querySelectorAll("button")
    but.forEach(function (button) {
        button.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            })
        })
    })
})