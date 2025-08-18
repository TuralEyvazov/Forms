'use client'
import {Forms, TextInput} from "@/components/custom-components/index";
import {useForm} from "react-hook-form";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {zodResolver} from "@hookform/resolvers/zod";
import {registerValidator} from "@/validators/register.validator";
import {useRouter} from "next/navigation";

const RegisterForm = () => {
    const router = useRouter();

    const form = useForm({
        resolver: zodResolver(registerValidator),
        defaultValues: {
            first_name: "",
            last_name: '',
            email: '',
            password: '',
        }
    })
    const {control,reset,handleSubmit,formState:{errors}} = form

    const onSubmit = (data) => {
        console.log(data)
        reset()
        router.push("/login")
    }


    return (
        <Form {...form}>
            <Forms onSubmit={handleSubmit(onSubmit)}>
                <FormField
                    control={control}
                    name='first_name'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Adınız</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Adınız'/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name='last_name'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Soyadınız</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Soyadınız'/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name='email'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Email'/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={control}
                    name='password'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Şifrə</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Şifrə'/>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </Forms>
        </Form>
    );
};

export default RegisterForm;