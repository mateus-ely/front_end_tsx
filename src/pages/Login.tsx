import Input from "../components/Input";
import { useState } from "react"
import { Link } from "react-router";
import Button from "../components/Button";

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

                <Link to="/"> <img src="./logo.png" alt="" className="mb-4" /></Link>

                <Input
                    placeholder="E-mail"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    placeholder="Senha"
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button title="Login" variant="default" />

            </div>
        </form>
    )
}

export default Login; 