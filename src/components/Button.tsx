type ButtonType = {
    title: String;
    variant: "default" | "outline";
};

// const default ="bg-[#C92A0E] w-full py-2 rounded-md text-white text-sm font-bold cursor-pointer border-[#C92A0E] border-2"
// const outline ="bg-white w-full py-2 rounded-md text-bg-[#C92A0E]  text-sm font-bold cursor-pointer border-[#C92A0E] border-2"




const Button = ({ title, variant }: ButtonType) => {

    const buttonVariant = () => {
        if (variant === "default") {
            return "bg-[#C92A0E] w-full py-2 rounded-md text-white text-sm font-bold cursor-pointer border-[#C92A0E] border-2"
        }
    };

    return (
        <button className={buttonVariant()}>Login
            {title}
        </button>
    );
};

export default Button;