import ResortSite from "./ResortSite";
import resort from "./data/resort";

export default function Home() {
  return <ResortSite config={resort} />;
}
