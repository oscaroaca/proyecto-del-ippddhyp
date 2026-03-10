"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <Card title="Alta de usuario">
      <div className="space-y-3">
        <div>
          <div className="mb-1 text-xs text-slate-600">Nombre</div>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: Juan Pérez" />
        </div>
        <div>
          <div className="mb-1 text-xs text-slate-600">Email</div>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@empresa.com" />
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => {
              alert(`Guardar: ${name} / ${email}`);
              setName("");
              setEmail("");
            }}
          >
            Guardar
          </Button>
          <Button variant="secondary" onClick={() => { setName(""); setEmail(""); }}>
            Limpiar
          </Button>
        </div>
      </div>
    </Card>
  );
}