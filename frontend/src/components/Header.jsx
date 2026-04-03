export default function Header({ title, background }) {
  return (
    <div
      className="relative h-[300px] flex items-center justify-center text-white text-4xl font-bold uppercase tracking-wide"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <h1 className="relative z-10">{title}</h1>
    </div>
  )
}
