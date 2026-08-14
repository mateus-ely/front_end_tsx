import Input from "../components/Input";
import { useState } from "react"
import { Link } from "react-router";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmePassword, setConfirmPassword] = useState("");
    const [cep, setCep] = useState("");

    function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log(name, email, password, confirmePassword, cep);
    }


    return (
        <form className="flex h-screen justify-center bg-[#161410] items-center" onSubmit={handleSubmit}>
            <div className="w-[200px] bg-black flex justify-center flex-col items-center gap-2">
                <Link to="/"><img src="./logo.png" alt="" className="mb-4" /></Link>

                <Input placeholder="Nome" onChange={(e) => setName(e.target.value)} />
                <Input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} />
                <Input placeholder="Senha" type="password" onChange={(e) => setPassword(e.target.value)} />
                <Input placeholder="Confirme sua Senha" type="password" onChange={(e) => setConfirmPassword(e.target.value)} />
                <Input placeholder="Cep" type="text" onChange={(e) => setCep(e.target.value)} />

                <button className="bg-[#C92A0E] w-full py-2 rounded-md text-white font-bold text-sm cursor-pointer" >Login</button>
            </div>
        </form>
    )
}

export default Register; 