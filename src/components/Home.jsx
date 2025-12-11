import React from "react";

const Home = () => {
  return (
    <section className="min-h-screen bg-orange-500 py-12">
      {/* centered wrapper with max width so children can breathe */}
      <div className="mx-auto max-w-4xl px-4">
        {/* HEADER */}
        <header className="mb-8 flex flex-col items-center gap-2 rounded-md bg-yellow-400 p-6">
          <h1 className="text-3xl font-bold">Spotify Roaster</h1>
          <p className="text-lg">Get roasted a new way</p>
        </header>

        {/* MAIN CONTENT */}
        <article className="mb-8 flex w-full flex-col gap-8 rounded-md bg-green-400 p-6">
          {/* TEXT BLOCK */}
          <div className="rounded-md bg-yellow-200 p-4 text-left">
            <p>
              We strive to deliver the best service to our users with a focus on
              quality and innovation.
            </p>
            <p className="mt-2">
              We strive to deliver the best service to our users with a focus on
              quality and innovation.
            </p>
          </div>

          {/* HERO BUTTONS */}
          <div className="rounded-md bg-white p-6">
            {/* Use flex row on larger screens, stack on very small screens.
                Give the wrapper some horizontal padding room so buttons don't get squashed. */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                className="inline-flex items-center justify-center rounded-md px-8 py-3 text-xl font-medium text-white transition-shadow
                           bg-green-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-1"
                type="button"
              >
                🎵 Login with Spotify (Fast)
              </button>

              <button
                className="inline-flex items-center justify-center rounded-md px-8 py-3 text-xl font-medium text-white transition-shadow
                           bg-red-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-1"
                type="button"
              >
                📊 Extract Data & Submit (Slow)
              </button>
            </div>
          </div>

          {/* STATS GRID */}
          <div className="rounded-md bg-black p-6 text-white">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div
                  key={i}
                  className="stat-item flex flex-col items-center justify-center rounded-md bg-white/5 p-4 text-center"
                >
                  <h2 className="text-xl font-bold">10K+</h2>
                  <p className="text-sm opacity-80">Users</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* FOOTER */}
        <footer className="text-center text-sm">
          <p>Contact us at amanrajpoot5612@gmail.com</p>
        </footer>
        
      </div>
    </section>
  );
};

export default Home;
