export default function Skills() {
  const skills = ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "Node.js"];

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">My Skills</h1>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-black text-white px-6 py-2 rounded-full"
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
}