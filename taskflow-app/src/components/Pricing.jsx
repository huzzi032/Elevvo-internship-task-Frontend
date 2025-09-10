const pricing = [
  {
    name: "Free",
    price: "$0",
    features: ["Up to 10 tasks", "Basic notifications", "Single device sync"],
  },
  {
    name: "Pro",
    price: "$9.99/mo",
    features: [
      "Unlimited tasks",
      "Advanced notifications",
      "Multi-device sync",
      "Priority support",
    ],
  },
  {
    name: "Team",
    price: "$29.99/mo",
    features: [
      "All Pro features",
      "Team collaboration",
      "Admin controls",
      "Dedicated support",
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
        Pricing Plans
      </h2>
      <div className="grid gap-10 md:grid-cols-3">
        {pricing.map(({ name, price, features }, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-lg p-8 flex flex-col"
          >
            <h3 className="text-2xl font-bold mb-4 text-indigo-600">{name}</h3>
            <p className="text-3xl font-extrabold mb-6">{price}</p>
            <ul className="mb-8 space-y-3 flex-grow text-gray-700">
              {features.map((feat, idx) => (
                <li key={idx} className="flex items-center">
                  <svg
                    className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  {feat}
                </li>
              ))}
            </ul>
            <button
              className="mt-auto bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              aria-label={`Select ${name} plan`}
            >
              Choose {name}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}