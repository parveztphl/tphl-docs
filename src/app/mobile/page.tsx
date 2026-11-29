import SwaggerViewer from "@/components/SwaggerViewer";

export default function MobileDocsPage() {
  return (
    <main>
      <header className="border-b px-6 py-4">
        <h1 className="text-2xl font-bold">
          Mobile App API Documentation
        </h1>
        <p className="text-sm text-gray-500">
          Mobile API reference for developers
        </p>
      </header>

      <SwaggerViewer />
    </main>
  );
}
