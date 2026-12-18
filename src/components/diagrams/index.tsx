import type { DiagramName } from "@/content/projects";
import { BusinessModelDiagram } from "./business-model-diagram";
import { ChessDiagram } from "./chess-diagram";
import { ConciergeDiagram } from "./concierge-diagram";
import { EdosDiagram } from "./edos-diagram";
import { PoysisDiagram } from "./poysis-diagram";
import { ProductScoutDiagram } from "./product-scout-diagram";

/** Shows the line diagram for a project. Add a case here for a new diagram. */
export function Diagram({ name }: { name: DiagramName }) {
  switch (name) {
    case "edos":
      return <EdosDiagram />;
    case "poysis":
      return <PoysisDiagram />;
    case "product-scout":
      return <ProductScoutDiagram />;
    case "concierge":
      return <ConciergeDiagram />;
    case "business-model":
      return <BusinessModelDiagram />;
    case "chess":
      return <ChessDiagram />;
  }
}
