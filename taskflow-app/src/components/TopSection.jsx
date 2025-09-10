export default function TopSection() {
  return (
    <>
      <h1 className="text-5xl font-extrabold text-indigo-600 mb-4">TaskFlow</h1>
      <p className="text-xl max-w-xl mx-auto mb-8 text-gray-700">
        Organize your tasks, boost your productivity, and flow through your day effortlessly.
      </p>
      <a
        href="#pricing"
        className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
        aria-label="Get Started with TaskFlow"
      >
        Get Started
      </a>
    </>
  );
}