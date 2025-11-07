import { Header } from "./Header.js";
import { Banner } from "./Banner.js";
import { Item } from "./Item.js";
import { Footer } from "./Footer.js";

export function BaiTapThucHanhLayout() {
  return React.createElement(
    "div",
    null,
    React.createElement(Header, null),
    React.createElement(Banner, null),
    React.createElement(
      "div",
      { className: "container py-5" },
      React.createElement(
        "div",
        { className: "row" },
        React.createElement(Item, { title: "Feature One", description: "Description for feature 1" }),
        React.createElement(Item, { title: "Feature Two", description: "Description for feature 2" }),
        React.createElement(Item, { title: "Feature Three", description: "Description for feature 3" })
      )
    ),
    React.createElement(Footer, null)
  );
}
