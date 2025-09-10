const reviews = [
  {
    quote:
      "TaskFlow transformed how I organize my work. The interface is clean and the sync is flawless!",
    user: "– Sarah K.",
  },
  {
    quote:
      "I love the pricing options and the team collaboration features. Highly recommend TaskFlow!",
    user: "– James L.",
  },
  {
    quote:
      "The notifications keep me on track every day. TaskFlow is a game changer for productivity.",
    user: "– Priya M.",
  },
];

export default function Reviews() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 md:flex md:space-x-8 md:space-y-0">
      {reviews.map(({ quote, user }, i) => (
        <blockquote
          key={i}
          className="bg-indigo-700 rounded-lg p-8 shadow-lg flex flex-col justify-between"
        >
          <p className="text-lg italic mb-6">“{quote}”</p>
          <footer className="text-right font-semibold">{user}</footer>
        </blockquote>
      ))}
    </div>
  );
}