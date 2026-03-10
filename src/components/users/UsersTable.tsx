import Card from "@/components/ui/Card";

const rows = [
  { id: "u1", name: "Admin", email: "admin@empresa.com", role: "ADMIN" },
  { id: "u2", name: "Operador", email: "ops@empresa.com", role: "OPS" },
];

export default function UsersTable() {
  return (
    <Card title="Lista de usuarios">
      <div className="overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-slate-500">
            <tr>
              <th className="py-2">Nombre</th>
              <th>Email</th>
              <th>Rol</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="py-2 font-medium">{r.name}</td>
                <td className="text-slate-600">{r.email}</td>
                <td className="text-slate-600">{r.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}