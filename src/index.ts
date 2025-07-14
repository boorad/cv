import { AppRegistry } from "react-native";
import "./unistyles"; // must be before App import
import { App } from "./app/App";

AppRegistry.registerComponent("App", () => App);

AppRegistry.runApplication("App", {
  rootTag: document.getElementById("root")
});
