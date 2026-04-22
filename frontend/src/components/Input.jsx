export default function Input(props) {
    return (
      <input
        {...props}
        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    );
  }