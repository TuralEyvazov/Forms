'use client'
import {FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage,Form} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import {loginValidator} from "@/validators/auth.validator";
import { zodResolver } from "@hookform/resolvers/zod"
import {Forms, TextInput} from "@/components/custom-components/index";

const LoginForm = () => {
    const form = useForm({
        resolver: zodResolver(loginValidator),
        defaultValues: {
            email: "",
            password: "",
        }
    });

    const {control,reset,handleSubmit,formState:{errors}} = form;

    const onSubmit = (data) => {
        console.log(data);
        reset()
    }

    return (
        <Form {...form}>
            <Forms onSubmit={handleSubmit(onSubmit)}>
                <FormField
                    control={control}
                    name='email'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Email' />
                            </FormControl>
                                <FormMessage/>
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name='password'
                    render={({field}) => (
                        <FormItem>
                            <FormLabel>Şifrə</FormLabel>
                            <FormControl>
                                <TextInput {...field} placeholder='Şifrə' />
                            </FormControl>
                                <FormMessage/>
                        </FormItem>
                    )}
                />
            </Forms>
        </Form>
    );
};

export default LoginForm;