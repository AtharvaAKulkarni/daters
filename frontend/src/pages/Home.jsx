const Home = () => {
  return (
      <main className="flex-grow">
        <section className="relative flex h-[calc(100vh-80px)] min-h-[480px] w-full items-center justify-center">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrMQFVxKzJybLnG2ktJcf_KnJQezBDekKQXm0ExdNMENegKUoUNjMtAUcpRlHftKa2CWq2tF65JbXtRcLGOlMYG1Y3ljSXQSN_HrmLz88d4_vi0HTZrpBDcuyl_M0eVUEGNE9h3yRvQL0pksOhAn0x2p7QZUuM6JYEnQNaSb0G0AAcU0EZyU8CZ2_qLSN8It3kGV0BrJKjXHvjv-4CXS4ShpGQbjgqZNZwP_-m20vr9Rs38LYG1Oq0zxpzB5OrE3QkzErUJmotd6tt"
              alt="A colorful spread of various food dishes on a dark table."
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          {/* Hero Text */}
          <div className="relative z-10 flex flex-col items-center gap-6 p-4 text-center">
            <h1 className="text-4xl font-black leading-tight tracking-tighter text-white md:text-6xl">
              Delicious Meals, Served Fresh Daily.
            </h1>
            <p className="max-w-xl text-base font-normal leading-normal text-gray-200 md:text-lg">
              Explore our weekly menu featuring a variety of healthy and tasty
              options, made just for you.
            </p>
            <button className="flex min-w-[84px] max-w-[480px] items-center justify-center rounded-lg h-12 px-6 bg-primary text-white text-base font-bold tracking-wide transition-colors hover:bg-primary-hover">
              Explore The Menu
            </button>
          </div>
        </section>
      </main>
  );
};

export default Home;