import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#09090B] px-4 text-center text-zinc-100">
      <BrandMark size={36} />
      <p className="mt-6 font-mono text-[0.8rem] tracking-wider text-zinc-500 uppercase">404</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-[0.94rem] text-zinc-400">
        The link you opened doesn&apos;t exist on Zevranta Technologies. Head back to the main page
        or open the registration form from home.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-5 py-2.5 text-[0.88rem] font-semibold text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.98]"
      >
        <ArrowLeft size={16} weight="regular" aria-hidden="true" />
        <span>Back to home</span>
      </Link>
    </div>
  );
}
