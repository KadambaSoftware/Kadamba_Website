import { PrimaryButton } from '../components/buttons/Buttons';

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[75svh] items-center justify-center px-4 pt-24 pb-16 text-center">
      <div className="max-w-md">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#57952D]">
          404 · Page Not Found
        </p>
        <h1 className="fluid-h2 mt-3 font-display font-bold text-[#263238]">
          This branch doesn’t exist
        </h1>
        <p className="mt-4 text-base text-[#64748B]">
          The page you are looking for may have moved or been renamed.
        </p>
        <div className="mt-8">
          <PrimaryButton to="/" className="w-full sm:w-auto">
            Return Home
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
