import React from 'react';
import Link from "next/link";

const HomePage = () => {
    return (
        <div className="w-full min-h-screen flex items-center justify-center">
            <Link href='/login' className='text-my-primary font-bold text-2xl'>Daxil ol</Link>
        </div>
    );
};

export default HomePage;