const element = React.createElement("h1", { id: "first", className: "header", style: { color: "blue", fontSize: "34px" } }, "Hello, world!");
const element2 = React.createElement("h1", { id: "second", className: "header", style: { color: "red", fontSize: "34px" } }, "Hello, Katni!");

const div1 = React.createElement('div', {}, [element, element2]);

const Reactroot = ReactDOM.createRoot(document.getElementById("root"));

Reactroot.render(div1);

// Reactroot.render(element);
// Reactroot.render(element2);

