const features = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12 text-indigo-600 mx-auto mb-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7 7h10M7 17h10" />
      </svg>
    ),
    title: "Easy Task Management",
    description:
      "Organize your daily tasks effortlessly with intuitive drag-and-drop and smart lists.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12 text-indigo-600 mx-auto mb-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Real-Time Sync",
    description:
      "Keep your tasks updated across all devices instantly with cloud synchronization.",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12 text-indigo-600 mx-auto mb-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h11M9 21V3m0 0L3 7m6-4l6 4" />
      </svg>
    ),
    title: "Smart Notifications",
    description:
      "Never miss a deadline with customizable reminders and notifications.",
  },
];

export default function Features() {
  return (
    <>
      {features.map(({ icon, title, description }, i) => (
        <article
          key={i}
          className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow card-hover"
        >
          {icon}
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-600">{description}</p>
        </article>
      ))}
    </>
  );
}