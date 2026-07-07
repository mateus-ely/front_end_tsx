import Input from "../components/Input";
import { useState } from "react"
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(email);
        console.log(password);
    }


    return (
        <form className="flex h-screen justify-center bg-[#161410] items-center" onSubmit={handleSubmit}>
            <div className="w-[200px] bg-black flex justify-center flex-col items-center gap-2">
                <img src="./logo.png" alt="" className="mb-4" />
                <Input
                    placeholder="E-mail"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    placeholder="Senha"
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className="bg-[#C92A0E] w-full py-2 rounded-md text-white font-bold text-sm cursor-pointer" >Login</button>
            </div>
        </form>
    )
}

export default Login; 