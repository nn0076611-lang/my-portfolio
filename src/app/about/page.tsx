import Image from "next/image";

export default function About() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>

      <p className="max-w-2xl mx-auto text-gray-600 mb-8">
        I am a passionate developer with experience in building modern web
        applications using Next.js and Tailwind CSS.
      </p>

      <div className="flex flex-col md:flex-row gap-6 justify-center">
        <Image
          src="/about1.jpg"
          alt="about1"
          width={300}
          height={200}
          className="rounded-lg"
        />
        <Image
          src="/about2.jpg"
          alt="about2"
          width={300}
          height={200}
          className="rounded-lg"
        />
      </div>
    </div>
  );
}