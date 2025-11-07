export function Item({ title, description }) {
  return React.createElement(
    "div",
    { className: "col-lg-4 col-md-6 mb-4" },
    React.createElement(
      "div",
      { className: "card h-100" },
      React.createElement(
        "div",
        { className: "card-body" },
        React.createElement("h4", { className: "card-title" }, title),
        React.createElement("p", { className: "card-text" }, description)
      )
    )
  );
}
