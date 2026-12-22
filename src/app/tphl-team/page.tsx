import SwaggerViewer from "@/components/SwaggerViewer";

export default function TphlTeamDocsPage() {
  return (
    <main>
      <header className="border-b px-6 py-4">
        <h1 className="text-2xl font-bold">
          TPHL Team API Documentation
        </h1>
        <p className="text-sm text-gray-500">
          TPHL Team API reference for developers
        </p>
      </header>

      <SwaggerViewer />
    </main>
  );
}
