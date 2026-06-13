interface ProgramItem {
  emoji: string;
  title: string;
  desc: string;
}

interface Props {
  items: ProgramItem[];
}

export function ProgramSection({ items }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {items.map((item, i) => (
        <div
          key={i}
          className="flex items-center gap-4 bg-zinc-800 rounded-2xl p-5 border border-zinc-700 hover:border-violet-500/60 hover:bg-zinc-800/80 transition-all duration-200 group"
        >
          <span className="text-4xl shrink-0 group-hover:scale-110 transition-transform duration-200">
            {item.emoji}
          </span>
          <div>
            <p className="text-white font-semibold font-inter leading-snug">{item.title}</p>
            <p className="text-zinc-500 text-sm font-inter">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
