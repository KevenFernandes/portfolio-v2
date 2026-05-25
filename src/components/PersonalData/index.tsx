import { GithubIcon, LinkedinIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function PersonalData() {
  return (
    <header className="flex">
      <div className="flex flex-col gap-2 flex-1">
        <div>
          <h1 className="text-2xl">Keven Fernandes</h1>
          <div className="flex gap-2 text-white/60">
            <span>Next.js</span>
            <span>|</span>
            <span>Typescript</span>
            <span>|</span>
            <span>Tailwind</span>
          </div>
        </div>
        <p>
          Desenvolvedor <span className="text-indigo-500">Frontend</span> Junior
        </p>
        <div className="flex items-center gap-4">
          <Link
            href={"#"}
            className="border border-white rounded-sm p-1 hover:bg-indigo-600 transition-all hover:text-black"
          >
            <LinkedinIcon className="w-5 h-5" />
          </Link>
          <Link
            href={"#"}
            className="border border-white rounded-sm p-1 hover:bg-indigo-600 transition-all hover:text-black"
          >
            <GithubIcon className="w-5 h-5" />
          </Link>
          <Link
            href={"#"}
            className="border border-white rounded-sm p-1 hover:bg-indigo-600 transition-all hover:text-black"
          >
            <MailIcon className="w-5 h-5" />
          </Link>
        </div>
      </div>
      <div className="w-30 h-30 flex items-center justify-center overflow-hidden rounded-2xl border-2 border-white opacity-60">
        <Image
          src="/my-photo.jpeg"
          width={200}
          height={200}
          alt="Minha foto de perfil"
        />
      </div>
    </header>
  );
}
