import {Button} from "@/components/ui/button";


const  Forms = ({children,...props})=>{
    return (
        <form {...props} className='shadow-my-primary bg-white shadow-xl rounded-2xl w-full flex flex-col justify-center gap-2 px-6 py-6'>
            {children}
            <Button className='cursor-pointer h-10 bg-my-primary text-white'>Göndər</Button>
        </form>
    )
}

export default Forms