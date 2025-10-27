export const metadata = {
  title: "Contact Us | MyShop",
};

export default function Contact() {
  return (
    <section className="p-10 max-w-lg mx-auto">
      <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
        Contact Us
      </h1>
      <p className="text-gray-600 text-center mb-8">
        Have a question, feedback, or just want to say hi? 
        We'd love to hear from you!
      </p>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-600"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-600"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-gray-600"
        ></textarea>
        <button
          type="submit"
          className="bg-gray-800 text-white p-3 rounded hover:bg-gray-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
