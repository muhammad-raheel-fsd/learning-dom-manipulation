// Document
// Object
// Model

// console.log(JSON.stringify(document));
const body = document.body;

const main = document.createElement("main");
const container = document.createElement("div");
const lineElement1 = document.createElement("div");
const lineElement2 = document.createElement("div");
const lineElement3 = document.createElement("div");
lineElement1.classList.add("line", "line-1");
lineElement2.classList.add("line", "line-2");
lineElement3.classList.add("line", "line-3");

// main styling
main.style.width = "100%";
main.style.height = "100vh";
main.style.backgroundColor = "grey";
main.style.display = "flex";
main.style.justifyContent = "center";
main.style.alignItems = "center";

// container styling
container.style.display = "flex";
container.style.flexDirection = "column";
container.style.justifyContent = "space-evenly";
container.style.width = "300px";
container.style.height = "250px";
container.style.backgroundColor = "white";
container.style.border = "3px solid black";
container.style.borderRadius = "10px";
container.style.cursor = "pointer";
container.style.position = "relative";
// container.style.padding = "10px 0px";

// append all elements
container.appendChild(lineElement1);
container.appendChild(lineElement2);
container.appendChild(lineElement3);
main.appendChild(container);
body.appendChild(main);

// Selection code
const lines = document.getElementsByClassName("line");
Array.from(lines).forEach((line) => {
  line.style.width = "100%";
  line.style.height = "20%";
  line.style.backgroundColor = "black";
  line.style.borderRadius = "5px";
  line.style.transition = "all 0.3s ease";
  line.style.transformOrigin = "center";
});

// Click event listener
container.addEventListener("click", (event) => {
  if (container.id === "clicked") {
    // container.id = "";
    container.removeAttribute("id");
    lineElement2.style.display = "block";
    lineElement1.style.position = "relative";
    lineElement3.style.position = "relative";
    lineElement1.style.transform = "none";
    lineElement3.style.transform = "none";
  } else {
    container.id = "clicked";
    lineElement2.style.display = "none";
    lineElement1.style.transform = "rotate(45deg)";
    lineElement3.style.transform = "rotate(-45deg)";
    lineElement1.style.position = "absolute";
    lineElement3.style.position = "absolute";
  }
});
