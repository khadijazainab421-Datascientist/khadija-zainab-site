import { BarChart, ScatterChart } from "./Charts";
import { churnByContract, churnByTenure, housePoints, nidsImportance, nidsLabels, profitByRegion, salesByCategory, salesByYear } from "@/lib/data";


/** Interactive charts built from each project's real, reproduced results. */
export function ProjectCharts({ slug }: { slug: string }) {
  switch (slug) {
    case "customer-churn-prediction":
      return (
        <div className="grid grid-2">
          <BarChart title="Churn rate by tenure" note="New customers leave most often." unit="%" highlight={0}
            data={Object.entries(churnByTenure).map(([k, v]) => ({ label: `${k} mo`, value: v }))} />
          <BarChart title="Churn rate by contract" note="Longer commitments, far fewer departures." unit="%" highlight={0}
            data={Object.entries(churnByContract).map(([k, v]) => ({ label: k, value: v }))} />
        </div>
      );
    case "house-price-prediction":
      return <ScatterChart title="Actual vs predicted value (test set, n=102)" note="Points on the dashed line are perfect predictions. Hover over a point for its error." points={housePoints} xLabel="actual ($1000s)" yLabel="predicted ($1000s)" />;
    case "network-intrusion-detection":
      return (
        <div className="grid grid-2">
          <BarChart horizontal title="What the random forest relied on" note="The top features all describe reply (backward) traffic." unit="%" highlight={0}
            data={nidsImportance.map(([k, v]) => ({ label: k.replace(/_/g, " ").replace("backward", "bwd").replace("forward", "fwd").replace("packets", "pkts").replace("length", "len"), value: Math.round(v * 1000) / 10 }))} />
          <BarChart title="Class balance in the dataset" note="About 97% of records are attacks, so accuracy alone can mislead." highlight={1}
            data={Object.entries(nidsLabels).map(([k, v]) => ({ label: k, value: v })).reverse()} />
        </div>
      );
    case "sales-data-analysis":
      return (
        <div className="grid grid-2">
          <BarChart title="Sales by year" note="Growth every year, 2011–2014." highlight={3} fmt="millions"
            data={Object.entries(salesByYear).map(([k, v]) => ({ label: k, value: v }))} />
          <BarChart horizontal title="Profit by region (top 8)" note="Central leads by a wide margin." highlight={0} fmt="thousands"
            data={Object.entries(profitByRegion).map(([k, v]) => ({ label: k, value: v }))} />
          <BarChart title="Sales by category" highlight={0} fmt="millions"
            data={Object.entries(salesByCategory).map(([k, v]) => ({ label: k, value: v }))} />
        </div>
      );
    case "phishing-email-detector":
      return (
        <BarChart title="Evaluation on the held-out 20%" note="Precision and recall for the phishing class, from the project README." highlight={1} fmt="dec2"
          data={[{ label: "Accuracy", value: 0.9818 }, { label: "Precision", value: 0.99 }, { label: "Recall", value: 0.98 }, { label: "F1", value: 0.98 }]} />
      );
    default:
      return null;
  }
}
