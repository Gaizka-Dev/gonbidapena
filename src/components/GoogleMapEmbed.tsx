interface Props {
  lat: number;
  lng: number;
  zoom: number;
  name: string;
  address: string;
  openMapsLabel: string;
}

export function GoogleMapEmbed({ lat, lng, zoom, name, address, openMapsLabel }: Props) {
  // Para un embed con API key (recomendado para producción), reemplaza esta URL por:
  // `https://www.google.com/maps/embed/v1/place?key=TU_API_KEY&q=${lat},${lng}&zoom=${zoom}`
  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=${zoom}&output=embed`;
  const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl overflow-hidden border border-zinc-700 shadow-xl">
        <iframe
          title={name}
          src={embedSrc}
          width="100%"
          height="380"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <p className="text-white font-semibold font-inter">{name}</p>
          <p className="text-zinc-500 text-sm font-inter">{address}</p>
        </div>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-xl text-sm font-semibold text-zinc-300 hover:text-white transition-colors duration-200 font-inter"
        >
          <span>📍</span> {openMapsLabel}
        </a>
      </div>
    </div>
  );
}
