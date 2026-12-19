import { base } from "@/content/site";
export default function NotFound() {
  return (
    <main className="gutter flex min-h-svh flex-col justify-center">
      <h1 className="type-xl">Page not found</h1>
      <p className="mt-6 max-w-md text-xl text-mist">This page doesn’t exist, or it has moved.</p>
      <a href={`${base}/`} className="btn btn-solid mt-10 w-fit"><span>Back to the homepage</span></a>
    </main>
  );
}
