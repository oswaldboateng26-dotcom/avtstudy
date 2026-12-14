const PALS = [
  {
    src: "https://media.base44.com/images/public/6b158ef2c058facf45fa02cc/2d70e7b518441da0df14d514d7aaf17c_generated_image.png",
    alt: "A cartoon snowman in a green scarf",
  },
  {
    src: "https://media.base44.com/images/public/6b158ef2c058facf45fa02cc/6e75d1dbf8375a2ea2adf48ba69023c7_generated_image.png",
    alt: "A cartoon reindeer with a red nose",
  },
  {
    src: "https://media.base44.com/images/public/6b158ef2c058facf45fa02cc/2fc476d34f7c8778c2447bddfe452b55_generated_image.png",
    alt: "A cartoon penguin in a Santa hat holding a book",
  },
  {
    src: "https://media.base44.com/images/public/6b158ef2c058facf45fa02cc/34ddce9846fb2b7c265c88d50e2f5424_generated_image.png",
    alt: "A cartoon gingerbread person holding a pencil",
  },
];

/**
 * The little Christmas characters, gently bobbing. Decorative mascots, so the
 * images carry descriptions rather than meaning anything functional.
 */
export default function FestivePals({ className = "" }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <ul className="flex -space-x-3">
        {PALS.map((pal, i) => (
          <li key={pal.src} className="animate-bob" style={{ animationDelay: `${i * 0.35}s` }}>
            <img
              src={pal.src}
              alt={pal.alt}
              width={44}
              height={44}
              loading="lazy"
              className="h-11 w-11 rounded-full border-2 border-card bg-card object-cover shadow-sm"
            />
          </li>
        ))}
      </ul>
      <p className="text-[10.5px] font-semibold uppercase leading-tight tracking-[0.14em] text-slate-500">
        Happy Christmas
        <br />
        Revision with tinsel
      </p>
    </div>
  );
}