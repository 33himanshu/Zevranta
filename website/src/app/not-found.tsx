import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#111110] px-4 text-center text-[#F2EFE9]">
      <p className="text-[0.9rem] text-[#ABA69D]">Page not found</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">
        Nothing sits at this address.
      </h1>
      <p className="mt-3 max-w-md text-[0.96rem] text-[#ABA69D]">
        Return to the Zevranta Technologies home page to review project tracks or apply as a
        contributor.
      </p>
      <Link href="/" className="ts-button mt-8">
        Back to home
      </Link>
    </div>
  );
}
