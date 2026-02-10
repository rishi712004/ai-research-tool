import { useState } from "react";


const ConfidenceBar = ({ level }) => {
  if (!level) return null;

  const width =
    level === "High" ? "100%" :
    level === "Medium" ? "60%" :
    "30%";

  const color =
    level === "High" ? "bg-green-500" :
    level === "Medium" ? "bg-yellow-500" :
    "bg-red-500";

  return (
    <div className="mb-6">
      <div className="font-semibold mb-1">Model Confidence: {level}</div>
      <div className="w-full bg-gray-200 rounded h-3">
        <div className={`${color} h-3 rounded`} style={{ width }}></div>
      </div>
    </div>
  );
};


const Section = ({ title, value, evidence }) => {
  const [show, setShow] = useState(false);

  if (!value) return null;

  return (
    <div className="bg-gray-50 border rounded p-3 space-y-2">
      <div className="font-semibold">{title}</div>
      <div>{value}</div>

      {evidence && evidence !== "Not Mentioned" && (
        <>
          <button
            className="text-blue-600 text-sm"
            onClick={() => setShow(!show)}
          >
            {show ? "Hide Evidence" : "Show Evidence"}
          </button>

          {show && (
            <div className="text-xs text-gray-500 italic">
              "{evidence}"
            </div>
          )}
        </>
      )}
    </div>
  );
};

const List = ({ title, items, keyName }) => (
  <div className="space-y-3">
    <h2 className="text-lg font-bold">{title}</h2>

    {items && items.length > 0 ? (
      items.map((item, i) => (
        <Section
          key={i}
          title={`${title.slice(0, -1)} ${i + 1}`}
          value={item[keyName]}
          evidence={item.evidence}
        />
      ))
    ) : (
      <div className="text-gray-400">Not Mentioned</div>
    )}
  </div>
);

export default function Result({ data }) {
  if (!data) return null;

  return (
    <div className="space-y-6 mt-6">

      <ConfidenceBar level={data.confidence?.value} />

      <Section
        title="Tone"
        value={data.tone?.value}
        evidence={data.tone?.evidence}
      />

      <List title="Key Positives" items={data.positives} keyName="point" />
      <List title="Key Concerns" items={data.concerns} keyName="point" />

      <h2 className="text-xl font-bold">Forward Guidance</h2>

      <Section title="Revenue" {...data.guidance?.revenue} />
      <Section title="Margin" {...data.guidance?.margin} />
      <Section title="Capex" {...data.guidance?.capex} />

      <Section
        title="Capacity Utilization"
        value={data.capacity_utilization?.value}
        evidence={data.capacity_utilization?.evidence}
      />

      <List
        title="Growth Initiatives"
        items={data.growth_initiatives}
        keyName="initiative"
      />

      {data.missing_sections?.length > 0 && (
        <div className="bg-yellow-100 border border-yellow-400 p-4 rounded">
          <div className="font-semibold">Missing Information</div>
          <ul className="list-disc ml-5">
            {data.missing_sections.map((m, i) => (
              <li key={i}>{m}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
