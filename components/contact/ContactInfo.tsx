import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactInfo() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
        <div className="bg-white p-8 rounded-2xl shadow">
          <Mail className="w-8 h-8 mx-auto text-indigo-600 mb-4" />
          <h3 className="font-semibold mb-2">Email</h3>
          <p className="text-gray-600">contact@zenvio.in</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow">
          <Phone className="w-8 h-8 mx-auto text-indigo-600 mb-4" />
          <h3 className="font-semibold mb-2">Phone / WhatsApp</h3>
          <p className="text-gray-600">+91 96047 95870</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow">
          <MapPin className="w-8 h-8 mx-auto text-indigo-600 mb-4" />
          <h3 className="font-semibold mb-2">Pune</h3>
          <p className="text-gray-600">India</p>
        </div>
      </div>
    </section>
  );
}
