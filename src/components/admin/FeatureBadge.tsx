// Penanda fitur yang UI-nya sudah ada tapi backend-nya belum siap.
export type FeatureState = "ON_GOING" | "NEXT_UPDATE";

const LABEL: Record<FeatureState, string> = {
  ON_GOING: "On Going",
  NEXT_UPDATE: "Next Update",
};

// Sogan = coklat pewarna alami batik, satu-satunya warna di admin.
const STYLE: Record<FeatureState, string> = {
  ON_GOING: "bg-[#8B4513] text-white",
  NEXT_UPDATE: "bg-[#e8e6e1] text-[#6b6b6b]",
};

export default function FeatureBadge({ state }: { state: FeatureState }) {
  return (
    <span
      className={`inline-block rounded-[2px] px-2 py-[3px] text-[10px] font-semibold leading-none tracking-[0.5px] ${STYLE[state]}`}
    >
      {LABEL[state]}
    </span>
  );
}
