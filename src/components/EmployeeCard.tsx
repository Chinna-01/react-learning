export interface EmployeeCardProps {
  name: string;
  role: string;
  department: string;
}

function EmployeeCard({ name, role, department }: EmployeeCardProps) {
  return (
    <article className="border border-gray-300 rounded-lg p-4 m-4 shadow-lg bg-white text-black">
      <h2 className="text-xl font-bold">{name}</h2>
      <p>
        <strong>Role:</strong> {role}
      </p>
      <p>
        <strong>Department:</strong> {department}
      </p>
    </article>
  );
}

export default EmployeeCard;
