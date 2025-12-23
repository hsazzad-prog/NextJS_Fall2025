import Link from "next/link";


export default function MyNavBar() {
return (<>
<nav>
<ul>
<li><Link href="/" >Home </Link></li>
<li><Link href="about" >About </Link></li>
<li><a href="products">Products</a></li>
<li><a href="about/contact">Contact</a></li>
</ul>
</nav>
</>
);

} 