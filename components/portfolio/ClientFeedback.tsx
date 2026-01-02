"use client";

const feedbacks = [
  {
    name: "R. Sharma",
    role: "Local Business Owner",
    message:
      "Zenvio Web Solutions helped us create a professional website that actually brings customer inquiries. The process was smooth and fast.",
  },
  {
    name: "A. Khan",
    role: "Startup Founder",
    message:
      "Great communication and clean design. Our website now looks modern and trustworthy.",
  },
  {
    name: "P. Mehta",
    role: "Service Provider",
    message:
      "Very happy with the design quality and support. Highly recommended for small businesses.",
  },
];

export default function ClientFeedback() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Client Feedback
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {feedbacks.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition"
            >
              <p className="text-gray-700 mb-6">“{item.message}”</p>
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-gray-500">{item.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
