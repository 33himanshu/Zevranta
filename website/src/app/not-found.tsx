import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-black px-4 text-center text-zinc-100">
      <BrandMark size={36} variant="dark" />
      <p className="mt-6 font-mono text-[0.8rem] font-semibold tracking-wider text-violet-400 uppercase">
        404
      </p>
      <h1 className="mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-[0.92rem] text-zinc-400">
        The link you opened doesn&apos;t exist on Zevranta Technologies. Return home to browse
        specializations or open the registration form.
      </p>
      <Link
        href="/"
        className="scale-btn-primary mt-7 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[0.86rem] font-medium text-white"
      >
        <ArrowLeft size={16} weight="regular" aria-hidden="true" />
        <span>Back to home</span>
      </Link>
    </div>
  );
}
