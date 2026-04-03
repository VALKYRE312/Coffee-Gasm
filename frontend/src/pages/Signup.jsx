export default function Signup() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center text-amber-900 mb-6">Create an Account</h1>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full border border-gray-300 rounded p-2" />
          <input type="email" placeholder="Email" className="w-full border border-gray-300 rounded p-2" />
          <input type="password" placeholder="Password" className="w-full border border-gray-300 rounded p-2" />
          <button type="submit" className="w-full bg-amber-900 text-white rounded py-2 hover:bg-amber-800">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
