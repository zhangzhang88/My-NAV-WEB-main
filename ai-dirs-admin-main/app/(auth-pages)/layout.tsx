export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full items-center justify-center py-12">
      <div className="w-full max-w-md px-4">
        {children}
      </div>
    </div>
  );
}
