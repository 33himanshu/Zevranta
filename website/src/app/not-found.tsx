import Link from 'next/link';
import { ArrowLeft } from '@phosphor-icons/react/dist/ssr';
import { BrandMark } from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-white px-4 text-center text-slate-950">
      <BrandMark size={36} />
      <p className="mt-6 font-mono text-[0.8rem] font-semibold tracking-wider text-blue-600 uppercase">
        404
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-[0.94rem] text-slate-600">
        The link you opened doesn&apos;t exist on Zevranta Technologies. Return home to browse
        specializations or open the registration form.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-[0.88rem] font-semibold text-white hover:bg-blue-600"
      >
        <ArrowLeft size={16} weight="regular" aria-hidden="true" />
        <span>Back to home</span>
      </Link>
    </div>
  );
}
