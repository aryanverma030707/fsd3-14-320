
const Login = () => {
    const handleLogin = (formData) => {
        const username = formData.get("username");
        const password = formData.get("password");
        console.log("Username:", username);
        console.log("Password:", password);
    };
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
            <form action={handleLogin} className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
                <h1 className="mb-6 text-center text-2xl font-bold">Login</h1>
                <div className="mb-4">
                    <label className="mb-2 block font-medium">Username</label>
                    <input type="text" name="username" placeholder="Enter username" required className="w-full rounded-md border p-3"/>
                </div>
                <div className="mb-6">
                    <label className="mb-2 block font-medium">Password</label>
                    <input type="password" name="password" placeholder="Enter password" required className="w-full rounded-md border p-3"/>
                </div>
                <button type="submit" className="w-full rounded-md bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700">
                    Login
                </button>
            </form>
        </div>
    );
};
export default Login;
