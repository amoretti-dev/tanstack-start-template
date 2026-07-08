import { useBoolean } from "@/hooks";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";
import { EyeOffIcon, EyeIcon } from "lucide-react";

type PasswordInputProps = {
    placeholder?: string;
} & React.ComponentProps<"input">

export function PasswordInput({
    placeholder = "Password",
    ...props
}: PasswordInputProps) {
    const [pswVisible, togglePswVisible] = useBoolean(false);
    return <InputGroup>
        <InputGroupInput
            {...props}
            id="password"
            placeholder={placeholder}
            type={pswVisible ? "text" : "password"}
        />
        <InputGroupAddon align={"inline-end"}>
            <InputGroupButton
                type="button"
                onClick={() => togglePswVisible()}
                aria-label={pswVisible ? "Hide password" : "Show password"}
                aria-pressed={pswVisible}
                aria-controls="password"
            >
                {pswVisible ? (
                    <EyeOffIcon size={16} aria-hidden="true" />
                ) : (
                    <EyeIcon size={16} aria-hidden="true" />
                )}
            </InputGroupButton>
        </InputGroupAddon>
    </InputGroup>
}