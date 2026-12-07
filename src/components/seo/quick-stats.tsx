import { Container } from "@/components/layout/container";

type Stat = { value: string; label: string };

/** Homepage capabilities, expressed without unverified numerical claims. */
const stats: Stat[] = [
  { value: "Engineering", label: "Technical expertise" },
  { value: "Industrial", label: "Supply solutions" },
  { value: "Coordinated", label: "Installation support" },
  { value: "Infrastructure", label: "Energy and utilities" },
];

export function QuickStats() {
  return (
    <section className="bg-navy-dark border-y border-white/10 text-white">
      <Container className="grid grid-cols-2 gap-y-8 py-10 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-heading text-brand text-lg font-bold sm:text-xl lg:text-2xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-gray-300 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </Container>
    </section>
  );
}
