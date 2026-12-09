import { useState } from "react";
import { supabase } from "./supabase";
export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [esRegistro, setEsRegistro] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const handleSubmit = async () => {
    if (!email || !password) return;
    setCargando(true);
    setMensaje("");
    let result;
    if (esRegistro) {
      result = await supabase.auth.signUp({ email, password });
      if (!result.error) setMensaje("Revisa tu correo para confirmar el registro.");
    } else {
      result = await supabase.auth.signInWithPassword({ email, password });
      if (!result.error) onLogin(result.data.user);
    }
    if (result.error) setMensaje(result.error.message);
    setCargando(false);
  };
  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f0", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#1a1a2e", color: "white", padding: "1rem 2rem", width: "100%", display: "flex", alignItems: "center", gap: "12px", position: "fixed", top: 0 }}>
        <span style={{ fontSize: "24px" }}>!</span>
        <div style={{ fontWeight: 600, fontSize: "16px" }}>Asesoria Sindical</div>
      </div>
      <div style={{ background: "white", borderRadius: "12px", padding: "2rem", width: "100%", maxWidth: "400px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", marginTop: "80px" }}>
        <div style={{ fontWeight: 600, fontSize: "18px", marginBottom: "1.5rem", color: "#1a1a2e" }}>{esRegistro ? "Crear cuenta" : "Iniciar sesion"}</div>
        <div style={{ marginBottom: "1rem" }}>
          <div style={{ fontSize: "13px", color: "#666", marginBottom: "6px" }}>Email</div>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" type="email" style={{ width: "100%", padding: "10px 14px", border: "1px solid #e0e0e0", borderRadius: "8px", fontSize: "14px", outline: "none" }} />
        </div>
        <div style={{ marginBottom: "1.5rem" }}>
          <div style={{ fontSize: "13px", color: "#666", marginBottom: "6px" }}>Contrasena</div>
          <input value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimo 6 caracteres" type="password" style={{ width: "100%", padding: "10px 14px", border: "1px solid #e0e0e0", borderRadius: "8px", fontSize: "14px", outline: "none" }} />
        </div>
        {mensaje && <div style={{ fontSize: "13px", color: mensaje.includes("correo") ? "#22c55e" : "#dc2626", marginBottom: "1rem" }}>{mensaje}</div>}
        <button onClick={handleSubmit} disabled={cargando} style={{ width: "100%", padding: "12px", background: "#1a1a2e", color: "white", border: "none", borderRadius: "8px", fontSize: "14px", cursor: "pointer", fontWeight: 500 }}>
          {cargando ? "Cargando..." : esRegistro ? "Registrarse" : "Entrar"}
        </button>
        <div style={{ textAlign: "center", marginTop: "1rem", fontSize: "13px", color: "#666" }}>
          {esRegistro ? "Ya tienes cuenta? " : "No tienes cuenta? "}
          <span onClick={() => { setEsRegistro(!esRegistro); setMensaje(""); }} style={{ color: "#1a1a2e", fontWeight: 500, cursor: "pointer" }}>
            {esRegistro ? "Inicia sesion" : "Registrate"}
          </span>
        </div>
      </div>
    </div>
  );
}
