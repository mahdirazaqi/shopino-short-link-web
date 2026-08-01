import ShortenerForm from "@/components/ShortenerForm";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6">
      <div className="flex w-full max-w-lg flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
            کوتاه‌کننده لینک
          </h1>
          <p className="max-w-sm text-sm leading-6 text-slate-500 sm:text-base dark:text-slate-400">
            آدرس طولانی خود را وارد کنید تا در چند ثانیه نسخه کوتاه‌شده آن را
            دریافت کنید.
          </p>
        </div>

        <ShortenerForm />
      </div>
    </main>
  );
}
