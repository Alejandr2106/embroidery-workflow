interface Props {
  query: string;
  onChange: (q: string) => void;
}

export default function SearchBar({ query, onChange }: Props) {
  return (
    <div className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Buscar diseño..."
        className="w-full px-4 py-2 pl-10 rounded-xl bg-white border border-gray-200 shadow-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-blue-300"
      />
      <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
    </div>
  );
}
