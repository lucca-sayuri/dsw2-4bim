import { NavLink } from "react-router";

export default function Home() {
    return (
        <>
            <NavLink to="/assinar-newsletter">Assinar Newsletter</NavLink>
            <NavLink to="/cadastrar-produto">Cadastrar Produto</NavLink>
        </>
    )
}