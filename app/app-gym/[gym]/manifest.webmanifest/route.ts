import { manifiesto } from "@/lib/gym/manifiesto";
export function GET(_: Request, { params }: { params: { gym: string } }) {
  const g = params.gym.replace(/[^a-z0-9-]/g, "");
  return manifiesto(`/app-gym/${g}`, `/app-gym/${g}`, "Power Gym");
}
