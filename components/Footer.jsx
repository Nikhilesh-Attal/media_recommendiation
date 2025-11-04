export default function Footer() {
  return (
    <footer className="bg-white shadow-inner">
      <div className="container mx-auto py-4 px-6 text-center text-gray-600">
        © {new Date().getFullYear()} NextMedia. All rights reserved.
      </div>
    </footer>
  );
}
