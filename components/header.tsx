import Image from "next/image";
export default function Header() {
    return (
    <>
   
    <h1>My Header</h1>
    <Image src="/logo.jpg" alt="" width={50} height={50}/>
    </>);   
}