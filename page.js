export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold text-blue-600">
          Flyapp
        </h1>

        <div className="flex gap-6">
          <a href="#" className="text-gray-600">
            Home
          </a>
          <a href="#" className="text-gray-600">
            About
          </a>
          <a href="#" className="text-gray-600">
            Contact
          </a>
        </div>
      </nav>


      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-10 py-20">

        <h2 className="text-5xl font-bold text-gray-900">
          Build Something Amazing
        </h2>

        <p className="mt-5 max-w-xl text-lg text-gray-600">
          Flyapp helps you create modern websites with simple,
          powerful and clean technology.
        </p>

        <button className="mt-8 rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700">
          Get Started
        </button>

      </section>


      {/* Cards */}
      <section className="grid gap-6 px-10 pb-20 md:grid-cols-3">

        <div className="rounded-xl bg-gray-100 p-6">
          <h3 className="text-xl font-bold">
            Fast
          </h3>
          <p className="mt-2 text-gray-600">
            Create websites quickly and easily.
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-6">
          <h3 className="text-xl font-bold">
            Simple
          </h3>
          <p className="mt-2 text-gray-600">
            Clean code that anyone can understand.
          </p>
        </div>

        <div className="rounded-xl bg-gray-100 p-6">
          <h3 className="text-xl font-bold">
            Modern
          </h3>
          <p className="mt-2 text-gray-600">
            Build beautiful modern designs.
          </p>
        </div>

      </section>


    </main>
  );
}