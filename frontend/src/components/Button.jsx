export default function Button({ children, onClick, loading }) {
    return (
      <button
        onClick={onClick}
        disabled={loading}
        className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold disabled:opacity-50"
      >
        {loading ? "Processing..." : children}
      </button>
    );
  }