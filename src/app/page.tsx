import SwaggerViewer from "@/components/SwaggerViewer";

export default function Home() {
  return (
    <main>
      <header className="border-b px-6 py-4">
        <h1 className="text-2xl font-bold">
          Laravel API Documentation
        </h1>
        <p className="text-sm text-gray-500">
          API reference for developers
        </p>
      </header>

      <SwaggerViewer />
    </main>
  );
}