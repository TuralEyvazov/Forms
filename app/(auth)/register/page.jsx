import RegisterForm from "@/components/auth-components/RegisterForm";
import Link from "next/link";

const RegisterPage = () => {
    return (
        <div className='w-full'>
            <RegisterForm/>
            <p className="mt-8 text-sm text-center text-gray-600">
                Hesabın var?
                <Link href="/login" className="text-blue-600 ml-2 hover:text-blue-400">
                    Daxil ol
                </Link>
            </p>
        </div>
    );
};

export default RegisterPage;