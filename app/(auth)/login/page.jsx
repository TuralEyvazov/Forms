import LoginForm from "@/components/auth-components/LoginForm"
import Link from "next/link";


const LoginPage = () => {
    return (
        <div className='w-full'>
            <LoginForm/>
            <p className="mt-8 text-sm text-center text-gray-600">
                Hesabın yoxdur?
                <Link href="/register" className="text-blue-600 ml-2 hover:text-blue-400">
                    Qeydiyyatdan keç
                </Link>
            </p>
        </div>
    );
};

export default LoginPage;