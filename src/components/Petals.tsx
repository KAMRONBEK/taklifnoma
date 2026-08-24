const PETALS = Array.from({ length: 14 }, (_, i) => i)

/** Fonda sekin tushadigan gul barglari */
export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {PETALS.map((i) => (
        <span className={`petal petal--${i % 7}`} key={i} />
      ))}
    </div>
  )
}
