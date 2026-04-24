import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center text-center p-10">
      <Image
        src="/profile.jpg"
        alt="profile"
        width={200}
        height={200}
        className="rounded-full mb-6"
      />

      <h1 className="text-3xl font-bold">Hi, I'm Noor 👋</h1>
      <p className="mt-4 text-gray-600 max-w-xl">
        I am a professional web developer specializing in Next.js, TypeScript,
        and Tailwind CSS.
      </p>
    </div>
  );
}