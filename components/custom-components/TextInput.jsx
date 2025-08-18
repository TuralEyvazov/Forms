import {Input} from "@/components/ui/input";

const TextInput = ({className, ...props}) => {
    return (
        <>
            <Input
            {...props}/>
        </>
    );
};

export default TextInput;