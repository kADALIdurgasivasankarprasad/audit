const ALL_CATEGORIES = [
  'Round Numbers',
  'Weekend Entries',
  'Period End',
  'Weak Narration',
  'Duplicate Check',
  'Manual Journal',
  'ML Anomaly',
];

interface CategoryFilterProps {
  selected: string[];
  onChange: (cats: string[]) => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const toggle = (cat: string) => {
    if (selected.includes(cat)) {
      onChange(selected.filter((c) => c !== cat));
    } else {
      onChange([...selected, cat]);
    }
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-700 mb-2">Filter by Category</h3>
      <div className="flex flex-wrap gap-2">
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => toggle(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
              selected.includes(cat)
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-300 hover:border-blue-400'
            }`}
          >
            {cat}
          </button>
        ))}
        {selected.length > 0 && (
          <button
            onClick={() => onChange([])}
            className="px-3 py-1.5 rounded-full text-xs font-medium text-red-600 border border-red-300 hover:bg-red-50"
          >
            Clear all
          </button>
        )}
      </div>
      {selected.length === 0 && (
        <p className="text-xs text-slate-400 mt-1">Showing all flagged rows. Click to filter.</p>
      )}
    </div>
  );
}
