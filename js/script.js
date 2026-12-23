
const div = document.createElement("div")
div.setAttribute("class", "container")
div.textContent = "Password: "

const wrap = document.createElement("div")
wrap.setAttribute("class", "wrapper")

const input = document.createElement("input")
input.setAttribute("type", "password")
input.setAttribute("class", "password")
input.setAttribute("id", "password")

const btn = document.createElement("button")
btn.setAttribute("type", "button")
btn.setAttribute("class", "btn-eye")

const icon = document.createElement("img")
icon.setAttribute("src", "images/eye.svg")
icon.setAttribute("class", "icon-eye")

btn.addEventListener("click", () => {
  if (input.getAttribute("type") === "password") {
    input.setAttribute("type", "text")
    icon.setAttribute("src", "images/eye-off.svg")
  } else {
    input.setAttribute("type", "password")
    icon.setAttribute("src", "images/eye.svg")
  }
})

btn.append(icon)
wrap.append(input, btn)
div.append(wrap)
document.body.append(div)
