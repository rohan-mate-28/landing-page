const addons = [
  {
    title: "Google Business Services",
    price: "₹1,499 – 2,999",
    items: [
      "Profile Setup – ₹1,499",
      "Full Optimization – ₹2,999",
      "Monthly Management – ₹1,999 / month",
    ],
  },
  {
    title: "Branding & Creative Design",
    price: "₹499 – 2,999",
    items: [
      "Logo Design – ₹1,999",
      "Business Card – ₹499",
      "Brochure/Flyer – ₹1,299",
      "Brand Kit – ₹2,999",
    ],
  },
  {
    title: "Social Media Setup & Management",
    price: "₹999 – 7,999",
    items: [
      "Setup + Bio – ₹999",
      "Setup + 10 Posts – ₹2,499",
      "Monthly Management – ₹3,999 – 7,999",
    ],
  },
];

export default function Addons() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Add-on Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {addons.map((addon, index) => (
            <div
              key={index}
              className="border rounded-2xl p-8 hover:shadow-lg transition bg-white"
            >
              <h3 className="text-2xl font-semibold mb-4">{addon.title}</h3>
              <p className="text-indigo-600 font-bold mb-4">{addon.price}</p>

              <ul className="space-y-2 text-gray-700 text-sm">
                {addon.items.map((item, i) => (
                  <li key={i}>✔ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
