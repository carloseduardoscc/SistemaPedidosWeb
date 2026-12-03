import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setUsuarioLogadoTrue } from "../service/authService"

export default function OAuthCallback() {
    const navigate = useNavigate();

    useEffect(() => {
        console.log("OAuthCallBack - callback recebido e usuário logado")
        setUsuarioLogadoTrue()
        window.location.href = "/"
    }, [navigate]);

    return <p>Autenticando usuário...</p>;
}