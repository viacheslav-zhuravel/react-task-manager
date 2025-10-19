// full height loader, not used yet, might be useful in future
const Loader = () => (
  <div className="flex flex-col justify-center items-center">
    <div className="flex items-center justify-center mb-6">
      <span className="relative flex h-24 w-24">
        <span className="animate-spin absolute inline-flex h-full w-full rounded-full border-8 border-gray-700 border-t-transparent"></span>
      </span>
    </div>
    <p className="text-4xl font-semibold text-gray-900 tracking-wide">Loading...</p>
  </div>
);

export default Loader;
