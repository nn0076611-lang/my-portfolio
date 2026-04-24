export default function Contact() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>

      <form className="max-w-md mx-auto space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-2 rounded"
        ></textarea>

        <button className="bg-black text-white px-6 py-2 rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}