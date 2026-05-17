import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Vision } from "./pages/Vision";
import { AircraftConcept } from "./pages/AircraftConcept";
import { Technology } from "./pages/Technology";
import { Sustainability } from "./pages/Sustainability";
import { Research } from "./pages/Research";
import { FounderStory } from "./pages/FounderStory";
import { Contact } from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "vision", Component: Vision },
      { path: "aircraft", Component: AircraftConcept },
      { path: "technology", Component: Technology },
      { path: "sustainability", Component: Sustainability },
      { path: "research", Component: Research },
      { path: "founder", Component: FounderStory },
      { path: "contact", Component: Contact },
    ],
  },
]);
